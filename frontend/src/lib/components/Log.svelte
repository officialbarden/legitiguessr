<style>
    .container {
        height: 560px;
        width: 280px;
        background-color: rgb(236, 236, 236);
        transform: translate(0, 10dvh);
        margin-right: 325px;
        padding: 20px;
        overflow-wrap: break-word;
    }

    .console {
        height: 560px;
        width: 280px;
        background-color: black;

        .log {
            height: 500px;
            width: 260px;
            background-color: antiquewhite;
            margin-left: 7.5px;
            top: 12px;
        }
    }

    .console-input {
        padding: 7px;


        color: rgb(0, 173, 0);
        transform: translate(0px, -48px);
        font-size: 25px;
        border: 1px rgb(94, 255, 94) solid;

        input {
            transform: translate(-12px, 0px);
            font-size: 20px;
            color: white;
            width: 200px;
            height: 28px;
            background: none;
            border: none;
            user-select: none;
        }


    }

</style>
<main>
    <div class="container">
        <div class="console">
        </div>
    </div>
</main>
<script></script>