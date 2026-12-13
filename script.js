
// Hall-Effekt erstellen
const hall = new Tone.Freeverb({
    roomSize: 0.75,
    dampening: 3000,
    wet: 0.22
}).toDestination();

// Klavier-Sampler
const piano = new Tone.Sampler({
    urls: {
        C4: "C4.mp3",
        "D#4": "Ds4.mp3",
        "F#4": "Fs4.mp3",
        A4: "A4.mp3",
        C5: "C5.mp3",
        "D#5": "Ds5.mp3",
        "F#5": "Fs5.mp3",
        A5: "A5.mp3"
    },
    baseUrl: "https://tonejs.github.io/audio/salamander/",
    onload: () => console.log("Piano geladen"),
    release: 0.8
}).connect(hall);

piano.volume.value = -6;


document.querySelectorAll(".note").forEach((note) => {
    note.addEventListener("click", async () => {
        try {
            await Tone.start();
            await Tone.loaded();

            // In der deutschen Notenschrift heißt der Ton B natural „H“.
            const germanNote = note.dataset.name;
            const pianoNote = germanNote === "H4" ? "B4" : germanNote;

            piano.triggerAttackRelease(pianoNote, "4n");

            note.classList.add("active");
            window.setTimeout(() => note.classList.remove("active"), 450);
        } catch (error) {
            console.error("Der Klavierton konnte nicht abgespielt werden:", error);
        }
    });
});
