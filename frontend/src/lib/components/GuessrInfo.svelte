<style>
    
    .container {
        height: 560px;
        width: 280px;
        background-color: rgb(190, 190, 190);
        transform: translate(0, 10dvh);
        margin-left: 325px;
        padding: 20px;
        overflow-wrap: break-word;
    }

    .game-control-instructions {
        color: white;
        position: absolute;
        bottom: 20px;
        margin: 0;
        padding: 0;
        font-size: 14px;
        line-height: 18px;
        
        list-style-type: none;
    }

    .landmark-image {
        position: absolute;
        height: 280px;
        width: 280px;
        background-color: black;
        color: white;
        text-align: center;
        top: 15px;
    }

    .landmark-information {
        text-align: center;
        height: 200px;
        width: 280px;
        background-color: rgb(0, 0, 0);
        position: absolute;
        top: 300px;

        h1 {
            font-size: 18px;
        }

        p {
            line-height: 2px;
            text-align: left;
            margin-left: 50px;
        }

        overflow-wrap: normal;
    }

</style>
<main>
    <div class="container">
        <div class="landmark-image">
            LANDMARK IMAGE
        </div>

        <div class="landmark-information">
            <h1>LANDMARK INFORMATION</h1>
            <p>POSITION: UNKNOWN</p>
            <p>TAKEN BY: UNKNOWN</p>
        </div>

        <div class="game-control-instructions">
            <li>WASD: MOVE</li>
            <li>ARROW UP/DOWN: CHANGE Y LEVEL</li>
            <li>MOVE MARKER TOWARDS landmark</li>
            <li>ENTER: MAKE GUESS</li>
        </div>
    </div>
</main>
<script></script>