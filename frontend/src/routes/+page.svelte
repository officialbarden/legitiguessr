<style></style>
<script lang=ts>
    import '../app.css'
    import{ goto } from "$app/navigation";

    function button(href: string): any {
        goto(href)
    }
</script>
<main>
    <div>
        <div>
            <h1>Legitiguessr - a World Guessing Game.</h1>
        </div>
        
        <div>
            <li>Find clues to identify the world.</li>
            <li>choose the world out of the given options.</li>
            <li>grind on a leaderboard!</li>
        </div>
        <div>
            <button onclick={button('/play')}>Play</button>
            <button onclick={button('/donate')}>Donate</button>
            <button onclick={button('/credits')}>Credits</button>
        </div>
    </div>
</main>