<style>
    .container {
        position: relative;
        height: 600px;
        width: 300px;
        background-color: rgb(255, 255, 255);
        transform: translate(0, 10dvh);
        margin-left: 20px;
        margin-right: 310px;
        overflow-x: hidden;
        overflow-wrap: break-word;
    }

    .console {       
        position: absolute;
        margin-top: 10px;
        margin-left: 11px;
        padding: 12px;
        color: green;
        height: 535px;
        width: 256px;
        background-color: black;

        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: green black;
        p {
            font-size: 12px;
            line-height: 10px;
        }
    }

    .console-input {
        position: absolute;
        margin-left: 11px;

        input {
            margin-top: 510px;
            min-width: 276px;
            min-height: 28px;
            transform: translate(0px, 50px);
            background-color: black;
            color: rgb(20, 150, 20);
            font-size: 15px;
            border:none;
        }
    }

</style>
<main>
    <div class="container">
        <div bind:this={console} class="console">
            Console
            {#each logs as log}
                <p>{log}</p>
            {/each}
        </div>
        <div class="console-input">
            <input type="text" bind:this={console_input} placeholder=">.." onkeydown={e => {
            if(e.key === "Enter" && console_input.value !== "") {
                sendCommand()
            }
            }}>
        </div>
    </div>
</main>
<script lang=ts>
    let logs: String[] = $state([])

    let console_input: HTMLInputElement;
    let console: HTMLDivElement;
    function sendCommand() {
        let inputVal = console_input.value;
        logs.push(`[${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}] ${inputVal}`)
        console_input.value = "";
        console.scrollTop = console.scrollHeight
    }
</script>