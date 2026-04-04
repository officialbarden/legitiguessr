<style>
    .container {
        position: relative;
        height: 600px;
        width: 300px;
        background-color: rgb(255, 255, 255);
        transform: translate(0, 10dvh);
        margin-left: 20px;
        margin-right: 310px;
        overflow: visible;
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

        h1 {
            font-size: 20px;
            margin: 0;
        }
        
        p {
            font-size: 12px;
            font-weight: 200;
            line-height: 15px;
        }
    }

    .console-input {
        pointer-events: none;  /* ADD THIS */
        position: absolute;
        margin-left: 11px;

        input {
            pointer-events: auto;  /* ADD THIS */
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
        <div bind:this={consoleEl} class="console">
            <h1>Console</h1>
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

    
    const commands = ['help']

    let console_input: HTMLInputElement;
    let consoleEl: HTMLDivElement;
    
    function sendCommand() {

        function pushToLogs(string: string) {
            logs.push(`[${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}] ${string}`)
        }

        let inputVal = console_input.value;     

        // Log it in Console.
        pushToLogs(inputVal)
        console_input.value = "";        
        consoleEl.scrollTop = consoleEl.scrollHeight;

        let parsedString: string[] = []
        inputVal.split(" ").forEach(word => {
            parsedString.push(word)
        })

        if (parsedString.some(word => commands.includes(word))) {

        } else {
            const SyntaxErrorMessage = `Console: (SyntaxError) the Command '${parsedString[0]}' does not exist.`
            pushToLogs(SyntaxErrorMessage)
        }

    }
</script>