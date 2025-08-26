// function handleCommand(command = null) {
//   const commandInput = command || document.getElementById("commandInput").value.toLowerCase();
//   const responseText = document.getElementById("responseText");

//   // Predefined commands
//   if (commandInput.includes("open youtube")) {
//     responseText.textContent = "Opening YouTube...";
//     speak("Opening YouTube...");
//     window.open("https://www.youtube.com", "_blank");
//   } else if (commandInput.includes("open google")) {
//     responseText.textContent = "Opening Google...";
//     speak("Opening Google...");
//     window.open("https://www.google.com", "_blank");
//   } else if (commandInput.includes("open facebook")) {
//     responseText.textContent = "Opening Facebook...";
//     speak("Opening Facebook...");
//     window.open("https://www.facebook.com", "_blank");
//   } else if (commandInput.includes("open twitter")) {
//     responseText.textContent = "Opening Twitter...";
//     speak("Opening Twitter...");
//     window.open("https://www.twitter.com", "_blank");
//   } else if (commandInput.includes("play music")) {
//     responseText.textContent = "Playing music...";
//     speak("Playing music...");
//     window.open("https://www.spotify.com", "_blank");
// }else if (commandInput.includes("weather")) {
//   responseText.textContent = "Fetching weather...";
//   speak("Fetching weather...");

//   fetch(`https://api.openweathermap.org/data/2.5/weather?q=London&appid=your_api_key`)
//       .then(response => response.json())
//       .then(data => {
//           const weather = `The weather in ${data.name} is ${data.weather[0].description}.`;
//           responseText.textContent = weather;
//           speak(weather);
//       })
//       .catch(error => {
//           responseText.textContent = "Sorry, I couldn't fetch the weather. Please try again.";
//           speak("Sorry, I couldn't fetch the weather.");
//       });
// }

//   else {
//     // Fallback: Search the command on Google
//     responseText.textContent = `Searching Google for "${commandInput}"...`;
//     speak("Searching on Google...");
//     window.open(`https://www.google.com/search?q=${encodeURIComponent(commandInput)}`, "_blank");
//   }
 


//   // Clear input field after handling command
//   document.getElementById("commandInput").value = "";
// }

// // Voice recognition setup with a greeting delay
// function startListening() {
//   speak("How can I help you?", () => {
//     const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
//     recognition.lang = "en-US";
//     recognition.interimResults = false;

//     recognition.onstart = () => {
//       document.getElementById("responseText").textContent = "Listening...";
//     };

//     recognition.onspeechend = () => {
//       recognition.stop();
//       document.getElementById("responseText").textContent = "Processing...";
//     };

//     recognition.onresult = (event) => {
//       const command = event.results[0][0].transcript.toLowerCase();
//       document.getElementById("commandInput").value = command;
//       handleCommand(command);
//     };

//     recognition.onerror = () => {
//       document.getElementById("responseText").textContent = "Sorry, I couldn't hear you. Please try again.";
//     };

//     recognition.start();
//   });
// }

// // Text-to-Speech function with a callback to start listening after speech
// function speak(text, callback) {
//   const speech = new SpeechSynthesisUtterance(text);
//   speech.lang = "en-US";

//   speech.onend = () => {
//     if (callback) callback();  // Start voice recognition after greeting
//   };

//   window.speechSynthesis.speak(speech);
// }

///////////////
function handleCommand(command = null) {
  const commandInputField = document.getElementById("commandInput");
  const responseText = document.getElementById("responseText");

  const commandInput = (command || commandInputField.value).toLowerCase().trim();
  commandInputField.value = ""; // Clear input field

  const speakAfterAction = (message) => {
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

  // YouTube search
  } else if (commandInput.match(/(search|find) .+ on youtube/)) {
    const searchQuery = commandInput
      .replace(/(search|find)/, "")
      .replace("on youtube", "")
      .trim();
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
    window.open(url, "_blank");
    speakAfterAction(`Searching YouTube for ${searchQuery}...`);

  // Weather using OpenWeatherMap
  } else if (commandInput.includes("weather")) {
    responseText.textContent = "Fetching weather...";
    speak("Fetching weather...");

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric`)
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

  // Fallback: Google Search
  } else {
    const url = `https://www.google.com/search?q=${encodeURIComponent(commandInput)}`;
    window.open(url, "_blank");
    speakAfterAction(`Searching Google for ${commandInput}...`);
  }
}

function startListening() {
  const responseText = document.getElementById("responseText");
  responseText.textContent = "Preparing to listen...";

  // Speak first, then start recognition
  const greeting = new SpeechSynthesisUtterance("How can I help you?");
  greeting.lang = "en-US";

  greeting.onend = () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onstart = () => {
      responseText.textContent = "Listening...";
    };

    recognition.onspeechend = () => {
      recognition.stop();
      responseText.textContent = "Processing...";
    };

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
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

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  window.speechSynthesis.speak(utterance);
}
