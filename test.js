// Function to handle user commands (either typed or from voice)
function handleCommand(command = null) {
    const commandInput = command || document.getElementById('commandInput').value.toLowerCase();
    const responseText = document.getElementById('responseText');
    
    // Predefined commands (for simplicity, you can add more commands here)
    if (commandInput.includes("open youtube")) {
      responseText.textContent = "Opening YouTube...";
      speak("Opening YouTube...");
      window.open("https://www.youtube.com", "_blank");
    } else if (commandInput.includes("open google")) {
      responseText.textContent = "Opening Google...";
      speak("Opening Google...");
      window.open("https://www.google.com", "_blank");
    } else if (commandInput.includes("open facebook")) {
      responseText.textContent = "Opening Facebook...";
      speak("Opening Facebook...");
      window.open("https://www.facebook.com", "_blank");
    } else if (commandInput.includes("open twitter")) {
      responseText.textContent = "Opening Twitter...";
      speak("Opening Twitter...");
      window.open("https://www.twitter.com", "_blank");
    } else if (commandInput.includes("set reminder")) {
      setReminder(commandInput, responseText);
    } else if (commandInput.includes("set timer")) {
      setTimer(commandInput, responseText);
    } else {
      // Fallback: Search the command on Google
      responseText.textContent = `Searching Google for "${commandInput}"...`;
      speak("Searching on Google...");
      window.open(`https://www.google.com/search?q=${encodeURIComponent(commandInput)}`, "_blank");
    }
  
    // Clear the input field after handling the command
    document.getElementById('commandInput').value = '';
  }
  
  // Function to handle reminder setting
  function setReminder(commandInput, responseText) {
    // Extract time from the command (for simplicity, assume the time is in a basic format like "in 5 minutes")
    const timeMatch = commandInput.match(/in (\d+) minutes/);
    if (timeMatch) {
      const minutes = parseInt(timeMatch[1]);
      setTimeout(() => {
        responseText.textContent = `Reminder: Time's up!`;
        speak("Reminder: Time's up!");
      }, minutes * 60000); // Convert minutes to milliseconds
      responseText.textContent = `Reminder set for ${minutes} minute(s).`;
      speak(`Reminder set for ${minutes} minute(s).`);
    } else {
      responseText.textContent = "I couldn't understand the reminder time. Please try again.";
      speak("I couldn't understand the reminder time. Please try again.");
    }
  }
  
  // Function to handle timer setting
  function setTimer(commandInput, responseText) {
    // Extract time from the command (for simplicity, assume the time is in a basic format like "set a timer for 10 minutes")
    const timeMatch = commandInput.match(/for (\d+) minutes/);
    if (timeMatch) {
      const minutes = parseInt(timeMatch[1]);
      setTimeout(() => {
        responseText.textContent = `Timer ended!`;
        speak("Timer ended!");
      }, minutes * 60000); // Convert minutes to milliseconds
      responseText.textContent = `Timer set for ${minutes} minute(s).`;
      speak(`Timer set for ${minutes} minute(s).`);
    } else {
      responseText.textContent = "I couldn't understand the timer duration. Please try again.";
      speak("I couldn't understand the timer duration. Please try again.");
    }
  }
  
  // Function to start voice recognition and listen for commands
  function startListening() {
    const responseText = document.getElementById('responseText');
    responseText.textContent = "Listening...";
  
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.interimResults = false;
  
    recognition.onstart = () => {
      document.getElementById('responseText').textContent = "Listening...";
    };
  
    recognition.onspeechend = () => {
      recognition.stop();
      document.getElementById('responseText').textContent = "Processing...";
    };
  
    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
      document.getElementById('commandInput').value = command;
      handleCommand(command);  // Pass the voice command to handleCommand function
    };
  
    recognition.onerror = () => {
      document.getElementById('responseText').textContent = "Sorry, I couldn't hear you. Please try again.";
    };
  
    recognition.start();
  }
  
  // Function for text-to-speech functionality
  function speak(text, callback) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
  
    speech.onend = () => {
      if (callback) callback();  // Execute the callback (e.g., start listening after speech)
    };
  
    window.speechSynthesis.speak(speech);
  }
  
  // Function to switch between Search and Voice tabs
  function showTab(tabName) {
    // Remove 'active' class from all tabs
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    
    // Add 'active' class to the selected tab
    if (tabName === 'search') {
      document.querySelectorAll('.tab')[0].classList.add('active');
      document.getElementById('commandInput').style.display = 'block';  // Show input field for search
    } else if (tabName === 'voice') {
      document.querySelectorAll('.tab')[1].classList.add('active');
      document.getElementById('commandInput').style.display = 'none';  // Hide input field for voice
      startListening();  // Start voice recognition when voice tab is clicked
    }
  }
  