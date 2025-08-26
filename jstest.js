function startListening() {
    const responseText = document.getElementById("responseText");
    responseText.textContent = "Preparing to listen...";
  
    const greeting = new SpeechSynthesisUtterance("How can I help you?");
    greeting.lang = "en-US";
  
    greeting.onend = () => {
      const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
      recognition.lang = "en-US";
      recognition.interimResults = false;
  
      recognition.onstart = () => {
        console.log("Recognition started.");
        responseText.textContent = "Listening...";
      };
  
      recognition.onspeechend = () => {
        recognition.stop();
        responseText.textContent = "Processing...";
      };
  
      recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase();
        console.log("Command from speech: ", command);
        document.getElementById("commandInput").value = command;
        handleCommand(command);
      };
  
      recognition.onerror = (event) => {
        if (event.error === 'no-speech') {
          responseText.textContent = "Sorry, I couldn't hear you. Please try again.";
          speak("Sorry, I couldn't hear you. Please try again.");
        } else if (event.error === 'audio-capture') {
          responseText.textContent = "Please check your microphone.";
          speak("Please check your microphone.");
        } else {
          responseText.textContent = "An error occurred. Please try again.";
          speak("An error occurred. Please try again.");
        }
      };
  
      recognition.start();
    };
  
    window.speechSynthesis.cancel(); // Cancel previous utterances
    window.speechSynthesis.speak(greeting);
  }
  
  function handleCommand(command = null) {
    const commandInputField = document.getElementById("commandInput");
    const responseText = document.getElementById("responseText");
  
    const commandInput = (command || commandInputField.value).toLowerCase().trim();
    console.log("Command received: ", commandInput); // Debugging log
    commandInputField.value = ""; // Clear input field
  
    const speakAfterAction = (message) => {
      console.log("Speaking message: ", message); // Debugging log
      responseText.textContent = message;
      speak(message);
    };
  
    // Direct site opens
    if (commandInput.includes("open youtube")) {
      window.open("https://www.youtube.com", "_blank");
      speakAfterAction("Opening YouTube...");
    } else if (commandInput.includes("open google")) {
      window.open("https://www.google.com", "_blank");
      speakAfterAction("Opening Google...");
    } else if (commandInput.includes("open facebook")) {
      window.open("https://www.facebook.com", "_blank");
      speakAfterAction("Opening Facebook...");
    } else if (commandInput.includes("open twitter")) {
      window.open("https://www.twitter.com", "_blank");
      speakAfterAction("Opening Twitter...");
    } else if (commandInput.includes("play music")) {
      window.open("https://www.spotify.com", "_blank");
      speakAfterAction("Playing music...");
    } else if (commandInput.match(/(search|find) .+ on youtube/)) {
      const searchQuery = commandInput
        .replace(/(search|find)/, "")
        .replace("on youtube", "")
        .trim();
      const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
      window.open(url, "_blank");
      speakAfterAction(`Searching YouTube for ${searchQuery}...`);
    } else if (commandInput.includes("weather")) {
      responseText.textContent = "Fetching weather...";
      speak("Fetching weather...");
      fetch(`https://openweathermap.org/api=YOUR_API_KEY&units=metric`)
        .then(response => response.json())
        .then(data => {
          const weather = `The weather in ${data.name} is ${data.weather[0].description} with temperature ${data.main.temp}°C.`;
          responseText.textContent = weather;
          speak(weather);
        })
        .catch(() => {
          const errorMsg = "Sorry, I couldn't fetch the weather. Please try again.";
          responseText.textContent = errorMsg;
          speak(errorMsg);
        });
    } else {
      const url = `https://www.google.com/search?q=${encodeURIComponent(commandInput)}`;
      window.open(url, "_blank");
      speakAfterAction(`Searching Google for ${commandInput}...`);
    }
  }
  
  function speak(text) {
    console.log("Speaking: ", text);  // Add logging to check if this is being called
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  }
  