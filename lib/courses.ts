export type Lesson = {
  id: string; title: string; duration: string; xp: number;
  description: string; content: string[]; example: string; task: string;
};
export type Course = {
  id: string; title: string; short: string; description: string;
  color: string; icon: string; level: string; lessons: Lesson[];
};

const lesson = (id: string, title: string, description: string, example: string, task: string, content: string[] = []) => ({
  id, title, duration: "8 min", xp: 40, description,
  content: content.length ? content : [description, "Read the example carefully, then try changing it yourself.", "Small experiments are the fastest way to understand code."],
  example, task
});

export const courses: Course[] = [
  {
    id: "html", title: "HTML", short: "Build the structure of the web", description: "Learn how web pages are built, from your first element to accessible forms.", color: "#f28b55", icon: "5", level: "Beginner",
    lessons: [
      lesson("html-1","Meet HTML","HTML gives a web page its structure. It tells the browser what each piece of content means.","<!doctype html>\\n<html>\\n  <head><title>My first page</title></head>\\n  <body>\\n    <h1>Hello, LearnX!</h1>\\n    <p>I made my first web page.</p>\\n  </body>\\n</html>","Change the heading to your name."),
      lesson("html-2","Headings and paragraphs","Use headings to organise ideas and paragraphs for blocks of text.","<h1>My island</h1>\\n<h2>Places I love</h2>\\n<p>Sri Lanka is full of amazing places.</p>","Add one h2 heading and one paragraph."),
      lesson("html-3","Links and images","Links connect pages. Images add visual information.","<a href=\\"https://example.com\\">Visit a website</a>\\n<img src=\\"photo.jpg\\" alt=\\"A description\\">","Create a link to your favourite website."),
      lesson("html-4","Lists","Use ordered and unordered lists to group related items.","<ul>\\n  <li>Learn</li>\\n  <li>Practise</li>\\n  <li>Build</li>\\n</ul>","Make a list of three things you want to learn."),
      lesson("html-5","Forms","Forms collect information from people.","<form>\\n  <label for=\\"name\\">Your name</label>\\n  <input id=\\"name\\" name=\\"name\\">\\n  <button>Send</button>\\n</form>","Add an email input to the form.")
    ]
  },
  {
    id: "css", title: "CSS", short: "Make websites look amazing", description: "Style pages with colour, spacing, layouts and responsive design.", color: "#70a9ff", icon: "✳", level: "Beginner",
    lessons: [
      lesson("css-1","Meet CSS","CSS controls how HTML elements look on screen.","h1 {\\n  color: #a3ff12;\\n  font-size: 36px;\\n}\\nbody { background: #10131a; }","Change the heading colour and size."),
      lesson("css-2","Selectors","Selectors choose which HTML elements receive a style.",".card { padding: 20px; }\\n#main-title { text-align: center; }","Create a class called .highlight."),
      lesson("css-3","The box model","Every element is a box made of content, padding, border and margin.",".box {\\n  padding: 16px;\\n  border: 2px solid white;\\n  margin: 12px;\\n}","Give a box padding and a border."),
      lesson("css-4","Flexbox","Flexbox makes it easier to arrange items in a row or column.",".row { display: flex; gap: 12px; align-items: center; }","Place three cards in one row."),
      lesson("css-5","Responsive design","Media queries adapt layouts to different screen sizes.","@media (max-width: 600px) {\\n  .row { flex-direction: column; }\\n}","Make your cards stack on small screens.")
    ]
  },
  {
    id: "javascript", title: "JavaScript", short: "Bring your pages to life", description: "Learn variables, decisions, functions and browser interactions.", color: "#f4d35e", icon: "JS", level: "Beginner",
    lessons: [
      lesson("js-1","Your first JavaScript","JavaScript adds behaviour and interactivity to websites.","const greeting = 'Hello, LearnX!';\\nconsole.log(greeting);","Change the greeting message."),
      lesson("js-2","Variables","Variables store values that your program can use later.","let score = 0;\\nscore = score + 10;\\nconsole.log(score);","Create a variable named points and set it to 25."),
      lesson("js-3","Decisions","if and else let code choose what to do.","const age = 16;\\nif (age >= 13) {\\n  console.log('Welcome!');\\n} else {\\n  console.log('Keep exploring!');\\n}","Change the condition to check whether score is at least 50."),
      lesson("js-4","Functions","Functions package reusable instructions.","function sayHello(name) {\\n  return `Hello, ${name}!`;\\n}\\nconsole.log(sayHello('Nimal'));","Create a function that doubles a number."),
      lesson("js-5","DOM interaction","The DOM lets JavaScript read and change page elements.","document.querySelector('h1').textContent = 'You did it!';","Change a paragraph's text using querySelector.")
    ]
  },
  {
    id: "python", title: "Python", short: "Start coding with confidence", description: "A friendly first programming language for automation, data and AI.", color: "#7ec8a4", icon: "Py", level: "Beginner",
    lessons: [
      lesson("py-1","Hello, Python","Python is known for readable code and is used in many fields.","print('Hello, LearnX!')\\nprint('Ayubowan!')","Print your name on the screen."),
      lesson("py-2","Variables and values","Variables give names to values such as text and numbers.","name = 'Kamal'\\nage = 16\\nprint(name, age)","Create a variable called favourite_subject."),
      lesson("py-3","Numbers and maths","Python can perform arithmetic using familiar operators.","price = 250\\nquantity = 3\\ntotal = price * quantity\\nprint(total)","Calculate the total for 4 items costing 120 each."),
      lesson("py-4","Conditions","Conditions let a program make decisions.","marks = 72\\nif marks >= 50:\\n    print('Pass')\\nelse:\\n    print('Try again')","Change the pass mark to 40."),
      lesson("py-5","Loops","Loops repeat actions so you don't have to write them again.","for day in range(1, 4):\\n    print('Day', day, '- keep learning!')","Print the numbers from 1 to 5.")
    ]
  },
  {
    id: "c", title: "C", short: "Understand how programming works", description: "Build strong foundations with variables, conditions, loops and functions.", color: "#a69bff", icon: "C", level: "Beginner",
    lessons: [
      lesson("c-1","Your first C program","A C program starts in main. printf displays text in the terminal.","#include <stdio.h>\\n\\nint main(void) {\\n    printf(\\"Hello, LearnX!\\\\n\\");\\n    return 0;\\n}","Change the message inside printf."),
      lesson("c-2","Variables","Variables store typed values such as integers and decimal numbers.","int age = 16;\\nfloat price = 99.50f;\\nprintf(\\"%d %.2f\\\\n\\", age, price);","Create an integer variable named score."),
      lesson("c-3","Conditions","if and else choose a path based on a condition.","int marks = 65;\\nif (marks >= 50) {\\n    printf(\\"Pass\\\\n\\");\\n} else {\\n    printf(\\"Try again\\\\n\\");\\n}","Change the marks and test both outcomes."),
      lesson("c-4","Loops","Loops repeat a block of instructions.","for (int i = 1; i <= 5; i++) {\\n    printf(\\"%d\\\\n\\", i);\\n}","Make the loop count from 1 to 10."),
      lesson("c-5","Functions","Functions split a program into reusable parts.","int doubleNumber(int value) {\\n    return value * 2;\\n}","Write a function that adds two integers.")
    ]
  }
];

export const allLessons = courses.flatMap(c => c.lessons.map(l => ({ ...l, courseId: c.id, courseTitle: c.title })));
export const missions = [
  { id: "daily-lesson", title: "Tiny step, big progress", description: "Complete one lesson today.", xp: 50, icon: "BookOpen" },
  { id: "daily-play", title: "Try it out", description: "Open a code example and experiment with it.", xp: 30, icon: "Code2" },
  { id: "daily-quiz", title: "Quick thinker", description: "Answer a lesson check-in question.", xp: 20, icon: "Brain" }
];