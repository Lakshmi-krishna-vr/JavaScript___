let theme = localStorage.getItem("theme");

if (theme === "dark") {
    document.body.classList.add("dark");
}
else {
    document.body.classList.add("light");
}


// Light mode function
function lightMode() {

    document.body.classList.remove("dark");
    document.body.classList.add("light");

    localStorage.setItem("theme", "light");

    console.clear();
    console.log("Light mode enabled");
}


function darkMode() {

    document.body.classList.remove("light");
    document.body.classList.add("dark");

    localStorage.setItem("theme", "dark");

    console.clear();
    console.log("Dark mode enabled");
}