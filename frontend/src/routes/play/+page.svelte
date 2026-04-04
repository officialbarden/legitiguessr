<style>
    .container {
        justify-self: center;
        display: flex;
        position: relative;
    }
</style>
<script>
    import DisplayScreen from "$lib/components/DisplayScreen.svelte";
    import GuessrInfo from "$lib/components/GuessrInfo.svelte";
    import Log from "$lib/components/Log.svelte";

</script>
<main>
    <div class="container">
        <DisplayScreen />
        <Log />
        <GuessrInfo />
    </div>
</main>