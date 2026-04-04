<style>
    @import url('https://fonts.googleapis.com/css2?family=B612+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');

    * {
        box-sizing: border-box;
        font-family: 'B612 Mono';
        line-height: 12px;
    }

    .display {
        margin: 0;
        padding: 0;
        margin-top: 10dvh;
        background-blend-mode: lighten;
        position: absolute;
        
        left: 35dvw;
        right: 35dvw;
        justify-self: center;
        background: none;
        background-image: 'none';
        background-size: 100% 100%;
    }

    .display-coordinates {
        position: absolute;
        color: white;
        left: 10px;

        font-family: 'B612 Mono';
        letter-spacing: 1px;
        font-size: 20px;
        line-height: 10px;
        -webkit-text-stroke: 1px black;
    }

    .display-information {
        text-align: center;    
    }

    .display-controls-field {
        margin: 0;
        padding: 0;
        display: flex;
    }
    
    .display-controls-right {
        display: flex;
        position: absolute;
        right: 0;
        transform: translate(0px, -40px);

        button {
            height: 35px;
            background-color: black;
            color: white;
        }
    }

    .display-controls-left {
        font-size: 12px;
        display: flex;
        position: absolute;
        transform: translate(10px, -40px);
    }

</style>
<main>
            <div class="display">
                <!--Display Controls-->
                <div class="display-controls-field">
                    <div class="display-controls-left">
                        <h1>{displayStateTitle}.</h1>
                    </div>
                    <div class="display-controls-right">
                        <button onclick={togglePowerButton}>ON</button>
                        <button>TOGGLE MAP</button>
                        <button>CONNECT</button>
                    </div>
                </div>

                {#if displayState === "ON_CONNECTED"}
                    <div class="display-coordinates">
                        <p>X: {markerPosition.x}, Z: {markerPosition.z}</p>
                        <p>Y_layer: {markerPosition.y_layer}</p>
                    </div>
                {/if}
                <canvas bind:this={displayCanvas} height="600" width="600"></canvas>
                <p class="display-information">CURRENTLY VIEWING: LOBBY SCHEMA</p>
                <p class="display-information">BLUEPRINT VERSION: V1.0</p>
                <p class="display-information">MAP MODE: PHYSICAL</p>
            </div>
</main>  


<script lang=ts>
    import '../../app.css'
    import noiseEffect from '$lib/assets/effects/static/1.png'
    import noiseEffectAudio from '$lib/assets/effects/static/noise.mp3'
    import fetchingSignal_1 from '$lib/assets/effects/fetching_signal/1.png'
    import fetchingSignal_2 from '$lib/assets/effects/fetching_signal/2.png'
    import fetchingSignal_3 from '$lib/assets/effects/fetching_signal/3.png'
    const fetchingSignalFrames = [fetchingSignal_1, fetchingSignal_2, fetchingSignal_3]
    import markerImage from '$lib/assets/effects/marker.png'

    // 'OFF', 'ON_STATIC', 'ON_FETCHING-SIGNAL', 'ON_CONNECTED', 'ON_CONNECTION-INTERRUPTED'
    let displayState: String = $state('OFF')
    let displayStateTitle: String = $state('LegitiGuessr')
    //  Store X,Y,Z of Marker.
    let markerPosition: {x: number, y_layer: number, z: number} = $state({x: 0, y_layer: 1, z: 0})

    let displayCanvas: HTMLCanvasElement;

    let noiseTextureUVOffset: number = 0;
    let isPlayingAudio = false
    
    function displayNoise() {

        displayStateTitle = 'STARTING..' // Set Title
        const audio = new Audio(noiseEffectAudio)
        audio.pause()
        audio.loop = true
        if (isPlayingAudio == false) audio.play()
        isPlayingAudio = true
        
        for (let i = 0; i < 200; i++) {
            if (i == 200) {
                i = 0
                noiseTextureUVOffset = 0
            }
            noiseTextureUVOffset += i
        }
        // displayCanvasContext.drawImage(noiseEffect, 0, 0, displayCanvas.width, displayCanvas.height)
        displayCanvas.style.setProperty('background-image', `url(${noiseEffect})`)
        displayCanvas.style.setProperty('background-position', `right ${noiseTextureUVOffset}px`) // Animate Noise
        requestAnimationFrame(displayNoise)
    }

    let cleanupFetchingSignal: any = null;
    let powerOnTimeout: any = null;

    function displayFetchingSignal() {
        displayStateTitle = 'FETCHING SIGNAL..';
        let frame = 0;
        const interval = setInterval(() => {
            displayCanvas.style.setProperty(
                'background-image',
                `url('${fetchingSignalFrames[frame]}')`
            );
            frame = (frame + 1) % fetchingSignalFrames.length;
        }, 1000);

        // Return cleanup so the caller can stop it
        return () => clearInterval(interval);
    }

    function stopFetchingSignal() {
        if (cleanupFetchingSignal) {
            cleanupFetchingSignal();
            cleanupFetchingSignal = null;
        }
    }

    function togglePowerButton() {
        if (displayState === "OFF") {
            displayState = "ON_STATIC";

            powerOnTimeout = setTimeout(() => {
                displayState = "ON_FETCHING-SIGNAL";
                console.log(displayState)
                cleanupFetchingSignal = displayFetchingSignal(); // store cleanup
            }, 5000);

        } else {
            // Cancel pending transition if still in static phase
            if (powerOnTimeout) {
                clearTimeout(powerOnTimeout);
                powerOnTimeout = null;
            }

            // Stop animation if fetching signal was active
            stopFetchingSignal();

            displayState = "OFF";
        }
    }


    $effect(() => {
        const displayCanvasContext = displayCanvas.getContext('2d')

        // Display STATIC Effect:
        switch (displayState) {
            case "ON_STATIC":
                displayNoise()
                break
            case "ON_FETCHING-SIGNAL":
                displayFetchingSignal()
                break
            case "ON_CONNECTED":
                const image = new Image()
                image.src = markerImage
                displayCanvasContext?.drawImage(image, 0, 0, displayCanvas.width, displayCanvas.height)
                displayCanvas.style.setProperty('background', 'rgb(140, 247, 255)')
                break
            case "OFF":
                displayCanvas.style.setProperty('background-image', 'none')
                displayCanvas.style.setProperty('background', 'black')
                break
        }
    })

</script>
