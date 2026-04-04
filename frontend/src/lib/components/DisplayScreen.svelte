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
                        {#if displayState !== "ON_CONNECTED"}
                            <button disabled>TOGGLE MAP</button>
                        {/if}
                        {#if displayState === "ON_CONNECTED"}
                            <button>TOGGLE MAP</button>
                        {/if}
                        <button onclick={togglePowerButton}>ON</button>
                    </div>
                </div>

                {#if displayState === "ON_CONNECTED"}
                    <div class="display-coordinates">
                        <p>X: {markerPosition.x}, Z: {markerPosition.z}</p>
                        <p>Y_layer: {markerPosition.y_layer}</p>
                    </div>
                {/if}
                <canvas tabindex="0" bind:this={displayCanvas} height="600" width="600"></canvas>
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

    import * as THREE from 'three';
    import { onMount } from 'svelte';
    import { on } from 'svelte/events';

    // 'OFF', 'ON_STATIC', 'ON_FETCHING-SIGNAL', 'ON_CONNECTED', 'ON_CONNECTION-INTERRUPTED'
    let displayState: String = $state('ON_CONNECTED')
    let displayStateTitle: String = $state('LegitiGuessr')
    //  Store X,Y,Z of Marker.
    let markerPosition: {x: number, y_layer: number, z: number} = $state({x: 0, y_layer: 1, z: 0})

    let displayCanvas: HTMLCanvasElement;

    let noiseTextureUVOffset: number = 0;
    
    
    let audio: HTMLAudioElement;
    
    let audioPlayed = false
    function displayNoise() {
        
        // Static Effect Audio
        if (!audioPlayed) {
            audio = new Audio(noiseEffectAudio)
            audioPlayed = true
        }
        if (displayState !== "ON_STATIC") return audio.pause();        

        displayStateTitle = 'STARTING..' // Set Title
        audio.loop = true
        audio.play()
        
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

    let isFetching = false
    let fetchingInterval: any;
    function displayFetchingSignal() {

        audio.loop = false
        audio.volume = 0;
        audio.pause();

        displayStateTitle = 'FETCHING SIGNAL..';
        let frame = 0;
        if (!isFetching) {
            fetchingInterval = setInterval(() => {
                displayCanvas.style.setProperty('background-image',`url('${fetchingSignalFrames[frame]}')`);
                displayCanvas.style.setProperty('background-position',`center`);
                frame = (frame + 1) % fetchingSignalFrames.length;
            }, 1000);
            isFetching = true
        }
        // Return cleanup so the caller can stop it
        // return () => clearInterval(interval);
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

            // Set all Toggles to false.
            audioPlayed = false
            isFetching = false
            clearInterval(fetchingInterval)
            audio.pause() // Pause Audio.

            displayStateTitle = "LegitiGuessr"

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
        // Display STATIC Effect:
        switch (displayState) {
            case "ON_FETCHING-SIGNAL":
                displayFetchingSignal()
                break
            case "ON_STATIC":
                displayNoise()
                break
            case "ON_CONNECTED":

                const image = new Image()
                image.src = markerImage
                break
            case "OFF":
                displayCanvas.style.setProperty('background-image', 'none')
                displayCanvas.style.setProperty('background', 'black')
                break
        }
    })

    onMount(() => {
        if (displayState === "ON_CONNECTED") {
                const scene = new THREE.Scene()
                const camera = new THREE.PerspectiveCamera(75, displayCanvas.width / displayCanvas.height, 0.1, 1000)
                const renderer = new THREE.WebGLRenderer({
                canvas: displayCanvas
            })
            renderer.setPixelRatio(window.devicePixelRatio)
            renderer.setSize(displayCanvas.height, displayCanvas.width)
            camera.position.z = 30  
            const geometry = new THREE.TorusGeometry(10, 3, 16, 100)
            const material = new THREE.MeshBasicMaterial( {color: 0xFF6347, wireframe: true} );
            const torus = new THREE.Mesh(geometry, material)

            scene.add(torus)


            
            
            const speed = 0.01;
            let lastTime = 0;
            const fpsinterval = 1000 / 60; // Target 60 FPS

            function animate(currentTime) {
                const delta = currentTime - lastTime;
                if (delta < fpsinterval) return;

                
                on(displayCanvas, 'keydown', event => {
                    if (event.key === "w") {
                        camera.position.y += speed
                    } else if (event.key === "s") {
                        camera.position.y -= speed
                    } 
                    
                    if (event.key === "a") {
                        camera.position.x -= speed
                    } else if (event.key === "d") {
                        camera.position.x += speed
                    }

                    console.log(event.key)
                    if (event.key === "ArrowDown") {
                        camera.position.z += speed
                    } else if (event.key === "ArrowUp") {
                        camera.position.z -= speed
                    }

    
                })
                requestAnimationFrame(animate)


                renderer.render( scene, camera )
            }
            animate()
        }
    })

</script>
