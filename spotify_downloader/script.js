const apiBtn = document.getElementById('fetchBtn');
const urlInput = document.getElementById('spotifyUrl');
const errorMsg = document.getElementById('errorMsg');

apiBtn.addEventListener('click', async () => {
    const songUrl = urlInput.value.trim();
    errorMsg.innerText = "";

    if (!songUrl.includes("spotify.com/track/")) {
        alert("❌ Please enter a valid Spotify Track link.");
        return;
    }

    apiBtn.innerText = "FETCHING...";

    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '4777076678mshc62b98bbb6ec4a9p138de3jsna3ad12f765b7',
            'X-RapidAPI-Host': 'spotify-downloader9.p.rapidapi.com'
        }
    };

    try {
        const trackId = songUrl.split("track/")[1].split("?")[0];
        const response = await fetch(`https://spotify-downloader9.p.rapidapi.com/downloadSong?songId=${trackId}`, options);
        const result = await response.json();

        console.log(result); // Debug

        if (result.success) {
            document.getElementById('songPreview').style.display = "block";
            document.getElementById('songTitle').innerText = result.data.title;
            document.getElementById('albumArt').src = result.data.cover;
            document.getElementById('downloadLink').href = result.data.downloadLink;
            alert("✅ Song found! Click Download.");
        } else {
            errorMsg.innerText = "Could not find song details.";
        }
    } catch (error) {
        console.error(error);
        alert("❌ API Error. Check your RapidAPI Key and Internet.");
    } finally {
        apiBtn.innerText = "FETCH SONG";
    }
});
