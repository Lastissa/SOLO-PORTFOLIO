const html = document.documentElement

const themeBtn = document.getElementById('theme-change');
themeBtn.addEventListener('click', ()=>{

    const themeMode = document.documentElement.getAttribute('data-theme');
    const themeImg = themeBtn.getElementsByTagName('img')[0]

    if (themeMode === 'light'){
        // Toggle from light to dark mode
        html.setAttribute('data-theme', 'dark');
        themeImg.setAttribute('src', 'images/light-mode.svg');
    }
    else{
        // Toggle from dark mode to light mode
        html.setAttribute('data-theme', 'light');
        themeImg.setAttribute('src', 'images/dark-mode.svg');
    }

})

alert(document.documentElement.clientWidth);