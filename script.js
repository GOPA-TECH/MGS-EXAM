// CBT question bank based on the supplied question document.
// Correct-answer indexes: 0 = A, 1 = B, 2 = C, 3 = D.
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxy5TY5m4G-F4gAQFrNXsCTgur1UZk-7xehyb9rJqCI0boLtTNldknLHQo7YM3FMEhh/exec";

function q(question, options, answer) {
  return { question, options, answer };
}

// JSS 1 & JSS 2: 30 questions
const jss12Questions = [
  q("What is Scratch used for?", ["Typing documents", "Creating games and animations", "Browsing the internet", "Playing music"], 1),
  q("What does the green flag do in Scratch?", ["Stops the computer", "Deletes the project", "Starts the project", "Changes the background"], 2),
  q("Which block starts the game when the green flag is clicked?", ["Forever", "When green flag clicked", "Stop all", "Wait"], 1),
  q("What is a sprite in Scratch?", ["A character or object in a project", "A computer keyboard", "A programming language", "A background colour"], 0),
  q("What is the function of the Forever block?", ["Runs a command once", "Deletes a sprite", "Repeats commands continuously", "Stops the game"], 2),
  q("Which block is used to set the score to zero?", ["Change score by 1", "Set score to 0", "Go to random position", "Move 10 steps"], 1),
  q("What does the Set Score to 0 block do?", ["Increases the score", "Reduces the score", "Resets the score to zero", "Ends the game"], 2),
  q("Which block increases the score by one?", ["Change score by 1", "Set score to 0", "Hide", "Show"], 0),
  q("What does the Go to Random Position block do?", ["Deletes the sprite", "Moves the sprite to a random location", "Stops the sprite", "Changes its colour"], 1),
  q("Which category contains the Forever block?", ["Motion", "Looks", "Control", "Sound"], 2),
  q("Which category contains the touching block?", ["Sensing", "Motion", "Sound", "Events"], 0),
  q("What does the If block do?", ["Repeats commands forever", "Checks a condition before running commands", "Changes the background", "Deletes the score"], 1),
  q("What is the function of the Touching block?", ["It checks whether two objects are touching", "It changes the sprite's colour", "It plays music", "It stops the computer"], 0),
  q("In the game, what happens when the two sprites touch each other?", ["The computer shuts down", "The score increases", "The game disappears", "The background changes"], 1),
  q("Which block is used to check if one sprite is touching another?", ["Move 10 steps", "Touching [Sprite]?", "Wait 1 second", "Hide"], 1),
  q("What does the Change Score by 1 block do?", ["Adds one to the score", "Removes the score", "Sets the score to zero", "Stops the game"], 0),
  q("Which block is used to make commands repeat continuously?", ["If", "Forever", "Wait", "Stop all"], 1),
  q("What happens when you click the red stop button in Scratch?", ["The game starts", "The game stops", "The score increases", "The sprite moves"], 1),
  q("What is the purpose of a variable in Scratch?", ["To store information", "To change the keyboard", "To open a browser", "To delete a project"], 0),
  q("Which of these is an example of a variable?", ["SCORE", "Forever", "Green Flag", "Motion"], 0),
  q("Which block belongs to the Motion category?", ["Go to random position", "Set score to 0", "Forever", "When green flag clicked"], 0),
  q("What happens if the score is set to zero when the green flag is clicked?", ["The score starts from zero", "The score starts from 100", "The game stops", "The sprite disappears"], 0),
  q("Why is the If block placed inside the Forever block in the game?", ["To check the touching condition continuously", "To delete the sprite", "To stop the game", "To change the computer's settings"], 0),
  q("What is the purpose of the stage in Scratch?", ["It is where the game or animation appears", "It stores computer files", "It types commands", "It controls the keyboard"], 0),
  q("What happens when a sprite goes to a random position?", ["It always returns to the same position", "It moves to a different randomly selected position", "It disappears permanently", "It stops responding"], 1),
  q("Which block would you use to increase the score by 5?", ["Set score to 0", "Change score by 5", "Go to random position", "Hide"], 1),
  q("What does the word 'condition' mean in Scratch programming?", ["A situation that is checked to see if it is true or false", "A type of computer", "A background image", "A sound effect"], 0),
  q("Which of these is an Events block?", ["Forever", "When green flag clicked", "Touching [Sprite]?", "Go to random position"], 1),
  q("What is the first thing you should do to test your Scratch game?", ["Delete all the blocks", "Click the green flag", "Close Scratch", "Switch off the computer"], 1),
  q("Why is the SCORE variable important in this game?", ["It displays the player's points", "It changes the computer screen", "It controls the mouse", "It deletes the sprites"], 0)
];

// JSS 3: 30 questions
const jss3Questions = [
  q("What is web design?", ["The process of creating websites", "The process of repairing phones", "The process of typing letters", "The process of playing games"], 0),
  q("What does HTML stand for?", ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Making Language", "Home Tool Markup Language"], 0),
  q("What is HTML used for?", ["Creating the structure of web pages", "Playing music", "Drawing pictures only", "Calculating numbers"], 0),
  q("Which software can be used to write HTML code?", ["Calculator", "Notepad", "Media Player", "Paint"], 1),
  q("Why do we create a folder before starting a web design project?", ["To delete files", "To organise and store project files", "To play games", "To browse the internet"], 1),
  q("What is an HTML file?", ["A file that contains HTML code", "A music file", "A picture file", "A video file"], 0),
  q("Which file extension is commonly used for HTML files?", [".mp3", ".jpg", ".html", ".exe"], 2),
  q("Which of these is a correct HTML filename?", ["index.html", "index.mp3", "index.jpg", "index.exe"], 0),
  q("Which declaration is written at the beginning of an HTML document?", ["<html5>", "<!DOCTYPE html>", "<start>", "<begin>"], 1),
  q("Why do we use <!DOCTYPE html>?", ["To create a paragraph", "To tell the browser that the document uses HTML5", "To change text colour", "To create a folder"], 1),
  q("Which tag represents the root of an HTML document?", ["<body>", "<head>", "<html>", "<title>"], 2),
  q("Which tag contains information about the HTML document?", ["<head>", "<p>", "<b>", "<br>"], 0),
  q("Which tag is used to give a web page a title?", ["<h1>", "<title>", "<p>", "<body>"], 1),
  q("Where does the title of an HTML document usually appear?", ["Inside the browser tab", "At the bottom of the keyboard", "Inside a folder", "On the computer desktop"], 0),
  q("Which tag contains the visible content of a web page?", ["<head>", "<title>", "<body>", "<DOCTYPE>"], 2),
  q("Which HTML tag is used to create a paragraph?", ["<h1>", "<p>", "<b>", "<title>"], 1),
  q("Which symbol is used to close an HTML paragraph tag?", ["<p>", "</p>", "<paragraph>", "<close>"], 1),
  q("Which tag is used to make text bold?", ["<i>", "<u>", "<b>", "<p>"], 2),
  q("Which tag is used to make text italic?", ["<i>", "<b>", "<u>", "<h1>"], 0),
  q("Which tag is used to underline text?", ["<p>", "<u>", "<i>", "<title>"], 1),
  q("What is the function of the <strong> tag?", ["To make text important, usually displayed in bold", "To create a folder", "To insert a picture", "To create a paragraph"], 0),
  q("Which tag is commonly used to emphasise text, usually displayed in italics?", ["<b>", "<em>", "<u>", "<body>"], 1),
  q("What does the <br> tag do?", ["Makes text bold", "Creates a line break", "Creates a folder", "Changes the title"], 1),
  q("Which of these is the correct way to write a heading?", ["<heading>Welcome</heading>", "<h1>Welcome</h1>", "<head>Welcome</head>", "<p1>Welcome</p1>"], 1),
  q("Which HTML tag creates the largest standard heading?", ["<h6>", "<h4>", "<h1>", "<h3>"], 2),
  q("What does this code do?\n\n<b>Hello World</b>", ["Makes Hello World bold", "Makes Hello World italic", "Underlines Hello World", "Deletes Hello World"], 0),
  q("What will this code display?\n\n<p>My School</p>", ["A picture", "A paragraph containing My School", "A video", "A folder"], 1),
  q("Which of these is the correct way to write an opening HTML tag?", ["p>", "(p)", "<p>", "{p}"], 2),
  q("What is the purpose of a closing tag in HTML?", ["To indicate where an HTML element ends", "To open a website", "To create a folder", "To delete a paragraph"], 0),
  q("Which of the following is a correct basic HTML document structure?", ["<!DOCTYPE html>\n<html>\n<head>\n<title>My Page</title>\n</head>\n<body>\n<p>Hello</p>\n</body>\n</html>", "<html>\n<body>\n<head>\n<p>Hello</p>\n</html>", "<title>\n<body>\n<p>Hello</p>", "<p>Hello</p>\n<title>My Page</title>"], 0)
];

// SS 1: 30 questions
const ss1Questions = [
  q("What is the purpose of the <input> tag in HTML?", ["To create headings", "To collect information from users", "To create paragraphs", "To add background images"], 1),
  q("Which input type is used to collect a user's name?", ["type=\"text\"", "type=\"date\"", "type=\"password\"", "type=\"number\""], 0),
  q("Which input type is used to collect a user's password?", ["type=\"text\"", "type=\"email\"", "type=\"password\"", "type=\"date\""], 2),
  q("Which input type allows users to enter only numerical values?", ["type=\"text\"", "type=\"number\"", "type=\"password\"", "type=\"email\""], 1),
  q("Which input type is used to select a date?", ["type=\"time\"", "type=\"number\"", "type=\"date\"", "type=\"text\""], 2),
  q("Which input type is best for collecting an email address?", ["type=\"email\"", "type=\"password\"", "type=\"date\"", "type=\"submit\""], 0),
  q("What happens when you use type=\"submit\"?", ["It creates a password field", "It creates a button used to submit a form", "It collects a date", "It creates a dropdown list"], 1),
  q("Which input type allows a user to choose one or more options using a small square box?", ["type=\"radio\"", "type=\"checkbox\"", "type=\"text\"", "type=\"date\""], 1),
  q("Which input type is used when a user should select only one option from a group?", ["type=\"checkbox\"", "type=\"password\"", "type=\"radio\"", "type=\"number\""], 2),
  q("What is the function of type=\"tel\"?", ["To collect a telephone number", "To collect a date", "To collect a password", "To submit a form"], 0),
  q("What is the purpose of the placeholder attribute?", ["To make an input field compulsory", "To display a hint inside an input field", "To delete an input field", "To submit a form"], 1),
  q("Which of the following correctly displays \"Enter your name\" inside an input field?", ["<input type=\"text\" value=\"Enter your name\">", "<input type=\"text\" placeholder=\"Enter your name\">", "<input type=\"text\" required=\"Enter your name\">", "<input placeholder-text=\"Enter your name\">"], 1),
  q("What happens to placeholder text when a user starts typing in the input field?", ["It becomes bold", "It disappears", "It changes to red", "It becomes a heading"], 1),
  q("What is the function of the required attribute?", ["It makes an input field compulsory before form submission", "It makes the text bold", "It changes the input colour", "It hides the input field"], 0),
  q("Which of the following makes a name field compulsory?", ["<input type=\"text\">", "<input type=\"text\" placeholder>", "<input type=\"text\" required>", "<input type=\"text\" disabled>"], 2),
  q("What happens if a user tries to submit a form with an empty required field?", ["The form submits successfully", "The browser prevents submission and displays a validation message", "The computer shuts down", "The input field disappears"], 1),
  q("Which statement about placeholder and required is correct?", ["Both perform exactly the same function", "Placeholder provides a hint, while required makes a field compulsory", "Placeholder submits the form", "Required changes the background colour"], 1),
  q("Which code correctly creates a compulsory email field with a hint?", ["<input type=\"email\" placeholder=\"Enter email\" required>", "<input type=\"text\" email=\"required\">", "<input type=\"email\" value=\"required\">", "<input placeholder=\"email\" type=\"submit\">"], 0),
  q("Which HTML tag is used to create a dropdown list?", ["<option>", "<select>", "<input>", "<dropdown>"], 1),
  q("Which HTML tag defines the choices inside a dropdown list?", ["<select>", "<choice>", "<option>", "<list>"], 2),
  q("What is the function of the <select> tag?", ["To create a paragraph", "To create a dropdown menu", "To create a password field", "To create a heading"], 1),
  q("What is the purpose of the <option> tag?", ["To define an item users can select from a dropdown list", "To create a new webpage", "To create a text field", "To change the font size"], 0),
  q("Which of the following is the correct way to create a dropdown list of genders?", ["<select>\n    <option>Male</option>\n    <option>Female</option>\n</select>", "<option>\n    <select>Male</select>\n</option>", "<input type=\"select\">", "<select>\n    <input>Male</input>\n</select>"], 0),
  q("What will the following code create?\n<select>\n    <option>Monday</option>\n    <option>Tuesday</option>\n    <option>Wednesday</option>\n</select>", ["Three text fields", "A dropdown list containing three days", "Three buttons", "A password field"], 1),
  q("Which attribute can be used on an <option> to make it the initially selected choice?", ["required", "placeholder", "selected", "checked"], 2),
  q("What is the function of the value attribute inside an option tag?", ["It specifies the value submitted when that option is selected", "It changes the background colour", "It makes the option compulsory", "It creates another dropdown list"], 0),
  q("Study the code below. What type of input field will it create?\n<input type=\"password\" placeholder=\"Enter password\" required>", ["A date field", "A compulsory password field with a hint", "A dropdown list", "A telephone field"], 1),
  q("Which code correctly creates a compulsory field for entering a student's age?", ["<input type=\"text\" placeholder=\"Age\">", "<input type=\"number\" placeholder=\"Enter age\" required>", "<select type=\"number\">", "<input type=\"password\" required>"], 1),
  q("Study the code below. What is the purpose of the required attribute in this dropdown?\n<select required>\n    <option value=\"\">Select your class</option>\n    <option>JSS1</option>\n    <option>JSS2</option>\n    <option>JSS3</option>\n</select>", ["It allows the user to skip the dropdown", "It requires the user to select a valid option before submitting", "It changes the dropdown colour", "It hides the options"], 1),
  q("Which of the following correctly creates a form field for a student's name, email and class selection?", ["<input type=\"text\" placeholder=\"Name\" required>\n<input type=\"email\" placeholder=\"Email\" required>\n\n<select required>\n    <option value=\"\">Select class</option>\n    <option>JSS1</option>\n    <option>JSS2</option>\n</select>", "<input type=\"password\">\n<select>\n    <input>JSS1</input>\n</select>", "<input type=\"date\" placeholder=\"Name\">\n<input type=\"number\" placeholder=\"Email\">", "<option>Name</option>\n<option>Email</option>"], 0)
];

// SS 2 & SS 3: 30 questions
const ss23Questions = [
  q("What is the function of margin: 0; in CSS?", ["Removes all text", "Removes the outer spacing of an element", "Changes the background colour", "Makes text bold"], 1),
  q("What does padding: 15px; do?", ["Adds 15px space inside an element", "Adds 15px space outside an element", "Changes the font size to 15px", "Makes the element 15px wide"], 0),
  q("Which CSS property is used to change the background colour of the navigation bar?", ["color", "font-color", "background-color", "text-color"], 2),
  q("What will happen when you write the following CSS code?\nnav {\n    background-color: black;\n}", ["The navigation text becomes black", "The navigation background becomes black", "The entire webpage disappears", "The navigation text becomes bold"], 1),
  q("What is the function of display: flex;?", ["It hides an element", "It arranges elements using a flexible layout", "It changes text colour", "It increases font size"], 1),
  q("Which CSS property is used to create space between items in a flex container?", ["margin", "padding", "gap", "color"], 2),
  q("What does gap: 20px; mean?", ["Creates 20px space between flex items", "Creates a 20px border", "Makes the text 20px bold", "Moves the entire webpage 20px down"], 0),
  q("What is the function of justify-content: space-between;?", ["Places items close together", "Distributes items with space between them", "Makes all items disappear", "Aligns text to the right only"], 1),
  q("Which CSS property is used to align flex items vertically at the centre of their container?", ["justify-content", "text-transform", "align-items", "font-weight"], 2),
  q("What does align-items: center; do?", ["Aligns flex items at the centre of the cross axis", "Changes the background to white", "Makes text bold", "Removes the margin"], 0),
  q("What does font-size: 50px; do?", ["Makes the text 50px in size", "Makes the text 50px bold", "Changes the text colour", "Creates 50px spacing outside the text"], 0),
  q("Which CSS property makes the text appear bold?", ["font-size", "font-weight", "font-style", "text-transform"], 1),
  q("What is the effect of font-weight: bold;?", ["Makes text italic", "Makes text bold", "Underlines text", "Changes text to uppercase"], 1),
  q("What does text-transform: uppercase; do?", ["Changes all text to lowercase", "Changes all text to capital letters", "Makes text bold", "Changes the background colour"], 1),
  q("Which CSS code will change a navigation label to white?", ["label {\n    background-color: white;\n}", "label {\n    color: white;\n}", "label {\n    font-size: white;\n}", "label {\n    text-transform: white;\n}"], 1),
  q("What is the difference between color and background-color in CSS?", ["They perform exactly the same function", "Color changes text colour, while background-color changes background colour", "Color changes spacing, while background-color changes font size", "Color creates borders, while background-color creates paragraphs"], 1),
  q("What is the function of list-style: none;?", ["Removes the bullet points from a list", "Removes all text from a webpage", "Changes the list background to black", "Makes list items bold"], 0),
  q("What does text-decoration: none; do when applied to navigation links?", ["Makes the links bold", "Removes the underline from the links", "Changes the links to uppercase", "Removes the links completely"], 1),
  q("Consider the following CSS code:\nnav ul {\n    display: flex;\n    gap: 20px;\n}\n\nWhat will this code achieve?", ["Places the list items in a row with 20px spacing", "Places the list items in a column with no spacing", "Makes the navigation background black", "Removes the navigation links"], 0),
  q("Which selector targets all list items inside an unordered list within a navigation bar?", ["nav ul li", "nav li ul", "nav a li", "ul nav a"], 0),
  q("What does the CSS selector nav ul li a target?", ["All paragraphs in the webpage", "All links inside list items within the navigation bar", "All headings in the webpage", "All images in the webpage"], 1),
  q("What is the purpose of the :hover pseudo-class?", ["To change an element's appearance when the mouse moves over it", "To remove an element permanently", "To make an element invisible", "To create a new webpage"], 0),
  q("Study this CSS code:\nnav ul li a:hover {\n    background-color: black;\n}\n\nWhat happens when a user moves the mouse over a navigation link?", ["The link disappears", "The link background changes to black", "The whole webpage becomes black", "The link changes into a paragraph"], 1),
  q("Which of these is the correct CSS declaration for making navigation links white?", ["font-color: white;", "text-color: white;", "color: white;", "background: text-white;"], 2),
  q("In the following code, what does padding: 30px; achieve?\nnav ul li a {\n    padding: 30px;\n}", ["Adds 30px of space inside each link element", "Adds a 30px border", "Changes the font size to 30px", "Adds 30px of space between paragraphs"], 0),
  q("Study the code below:\nnav {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\n\nWhat is the combined purpose of these three declarations?", ["To arrange navigation contents horizontally, distribute them and align them at the centre", "To change the navigation background to black", "To make navigation links uppercase", "To remove all navigation links"], 0),
  q("What will happen if you change font-size: 20px; to font-size: 30px;?", ["The text becomes smaller", "The text becomes larger", "The text disappears", "The background becomes larger"], 1),
  q("Which of the following CSS codes correctly makes a navigation bar black, its text white and its contents flexible?", ["nav {\n    color: black;\n    background-color: white;\n    display: block;\n}", "nav {\n    background-color: black;\n    color: white;\n    display: flex;\n}", "nav {\n    font-size: black;\n    padding: white;\n}", "nav {\n    text-transform: black;\n    display: none;\n}"], 1),
  q("If you want the navigation links to have 20px spacing between them, which declaration should you use?", ["padding: 20px;", "font-size: 20px;", "gap: 20px;", "color: 20px;"], 2),
  q("Study the complete CSS code below:\nlabel {\n    color: white;\n    font-size: 50px;\n    font-weight: bold;\n    text-transform: uppercase;\n}\n\nWhich statement correctly describes the appearance of the label?", ["Small black lowercase text", "Large white bold uppercase text", "Large black italic text", "Small white underlined text"], 1)
];

// Class names supported by the exam registration form.
const questions = {
  "JSS 1": jss12Questions,
  "JSS 2": jss12Questions,
  "JSS 3": jss3Questions,
  "SS 1": ss1Questions,
  "SS 2": ss23Questions,
  "SS 3": ss23Questions,
  "SSS 1": ss1Questions,
  "SSS 2": ss23Questions,
  "SSS 3": ss23Questions
};

let currentQuestions = [];
let examStarted = false;
let examSubmitted = false;
let timerInterval = null;
let examEndTime = null;
const EXAM_DURATION_SECONDS = 10 * 60;

function getElement(id) {
  return document.getElementById(id);
}

function showElement(element) {
  if (element) element.classList.remove("hidden");
}

function hideElement(element) {
  if (element) element.classList.add("hidden");
}

function startExam() {
  const name = getElement("studentName")?.value.trim() || "";
  const studentClass = getElement("studentClass")?.value.trim() || "";

  if (!name || !studentClass) {
    alert("Please enter your name and select your class.");
    return false;
  }

  currentQuestions = questions[studentClass];

  if (!currentQuestions || currentQuestions.length === 0) {
    alert("Questions are not available for the selected class. Please check the class selection.");
    return false;
  }

  examStarted = true;
  examSubmitted = false;

  hideElement(getElement("registration"));
  hideElement(getElement("resultSection"));
  showElement(getElement("examSection"));

  if (getElement("examTitle")) {
    getElement("examTitle").textContent = "Coding Examination";
  }

  if (getElement("studentInfo")) {
    getElement("studentInfo").textContent = `${name} — ${studentClass}`;
  }

  if (getElement("saveStatus")) {
    getElement("saveStatus").textContent = "";
  }

  displayQuestions();
  startTimer();
  return false;
}

function displayQuestions() {
  const examForm = getElement("examForm");
  if (!examForm) {
    alert('The exam form element with id="examForm" was not found in your HTML.');
    return;
  }

  examForm.innerHTML = "";
  currentQuestions.forEach((item, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.className = "question";
    const questionTitle = document.createElement("p");
    questionTitle.textContent = `${index + 1}. ${item.question}`;
    questionDiv.appendChild(questionTitle);

    item.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.className = "option";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question${index}`;
      radio.value = String(optionIndex);
      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${String.fromCharCode(65 + optionIndex)}. ${option}`));
      questionDiv.appendChild(label);
    });
    examForm.appendChild(questionDiv);
  });

  const submitButton = document.createElement("button");
  submitButton.type = "button";
  submitButton.textContent = "Submit Examination";
  submitButton.addEventListener("click", () => submitExam("manual"));
  examForm.appendChild(submitButton);
}

function startTimer() {
  const timerElement = getElement("timer");
  clearInterval(timerInterval);
  examEndTime = Date.now() + EXAM_DURATION_SECONDS * 1000;

  function updateTimer() {
    const secondsLeft = Math.max(0, Math.ceil((examEndTime - Date.now()) / 1000));
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;

    if (timerElement) {
      timerElement.textContent = `Time Remaining: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      submitExam("time");
    }
  }

  updateTimer();
  timerInterval = setInterval(updateTimer, 250);
}

function submitExam(reason = "manual") {
  if (!examStarted || examSubmitted) return;

  examSubmitted = true;
  examStarted = false;
  clearInterval(timerInterval);

  let score = 0;

  currentQuestions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="question${index}"]:checked`);

    if (selected && Number(selected.value) === item.answer) {
      score++;
    }
  });

  const total = currentQuestions.length;
  const percentage = Math.round((score / total) * 100);

  const result = {
    name: getElement("studentName")?.value.trim() || "",
    studentClass: getElement("studentClass")?.value.trim() || "",
    subject: getElement("subject")?.value.trim() || "Coding",
    score: `${score * 2}/${total * 2}`,
    percentage
  };

  hideElement(getElement("examSection"));
  showElement(getElement("resultSection"));

  if (getElement("resultText")) {
    getElement("resultText").textContent = "Your examination has been submitted successfully.";
  }

  if (getElement("saveStatus")) {
    getElement("saveStatus").textContent = reason === "time"
      ? "Time is up. Your answers have been submitted."
      : reason === "tab"
        ? "Your examination was submitted because you left the exam tab."
        : "Submitting your result...";
  }

  saveResult(result);
}

function saveResult(result) {
  const saveStatus = getElement("saveStatus");

  if (saveStatus) {
    saveStatus.textContent = "Saving your result...";
  }

  const iframe = document.createElement("iframe");
  iframe.name = "resultFrame";
  iframe.style.display = "none";

  document.body.appendChild(iframe);

  const form = document.createElement("form");
  form.method = "POST";
  form.action = SCRIPT_URL;
  form.target = "resultFrame";
  form.style.display = "none";

  Object.entries(result).forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = String(value);
    form.appendChild(input);
  });

  document.body.appendChild(form);

  let finished = false;

  function cleanup() {
    window.removeEventListener("message", handleMessage);
    form.remove();
    iframe.remove();
  }

  function handleMessage(event) {
    if (
      event.data &&
      event.data.type === "OBB_CBT_SAVE_RESULT"
    ) {
      finished = true;

      if (saveStatus) {
        saveStatus.textContent = event.data.success
          ? "Your result was recorded successfully."
          : "Your result could not be saved. Please contact the administrator.";
      }

      cleanup();
    }
  }

  window.addEventListener("message", handleMessage);

  form.submit();

  setTimeout(() => {
    if (!finished) {
      if (saveStatus) {
        saveStatus.textContent =
          "Your result was submitted, but confirmation could not be received. Please check with the administrator.";
      }

      cleanup();
    }
  }, 20000);
}

// Automatically submit when a student switches away from the exam tab.
document.addEventListener("visibilitychange", () => {
  if (document.hidden && examStarted && !examSubmitted) {
    submitExam("tab");
  }
});

// Supports existing HTML that calls startExam() or submitExam() inline.
window.startExam = startExam;
window.submitExam = submitExam;