const initRating = () => {
    console.log(initRating);
    const rating = document.getElementById("rating");

    const container = document.createElement("div");
    container.classList.add("container");
    console.log(container);
    document.body.appendChild(container);


    const divStar = document.createElement("div")
    divStar.classList.add("divStar");
    container.appendChild(divStar);

    const star = document.createElement("img");
    star.classList.add("star");
    star.src = "./assets/images/icon-star.svg";
    divStar.appendChild(star);

    const titre = document.createElement("h1");
    titre.textContent = "How did we do?"
    titre.classList.add("titre");
    container.appendChild(titre);

    const intro = document.createElement("p");
    intro.textContent = "Please let us know we did with your support request. All feedback is appreciated to help us improve our offering!"
    intro.classList.add("intro");
    container.appendChild(intro);

    const divButtons = document.createElement("div");
    divButtons.classList.add("divButtons");
    container.appendChild(divButtons);

    const button1 = document.createElement("button");
    button1.textContent = "1";
    button1.classList.add("buttonRate");
    button1.style.transition
    button1.addEventListener('mouseenter', () => {
        button1.classList.toggle('active1');
        console.log('Vous avez mis la note de 1 !')
    })
     button1.addEventListener('mouseleave', () => {
        
    })
    divButtons.appendChild(button1);

    const button2 = document.createElement("button");
    button2.textContent = "2";
    button2.classList.add("buttonRate");
    button2.addEventListener('mouseenter', () => {
        button2.classList.toggle('active2');
        console.log('Vous avez mis la note de 2 !')
    })
     button2.addEventListener('mouseleave', () => {
    })
    divButtons.appendChild(button2);

    const button3 = document.createElement("button");
    button3.textContent = "3";
    button3.classList.add("buttonRate");
    button3.addEventListener('mouseenter', () => {
        button3.classList.toggle('active3');
        console.log('Vous avez mis la note de 3 !')
    })
     button3.addEventListener('mouseleave', () => {
    })
    divButtons.appendChild(button3);

    const button4 = document.createElement("button");
    button4.textContent = "4";
    button4.classList.add("buttonRate");
    button4.addEventListener('mouseenter', () => {
        button4.classList.toggle('active4');
        console.log('Vous avez mis la note de 4 !')
    })
     button4.addEventListener('mouseleave', () => {
    })
    divButtons.appendChild(button4);

    const button5 = document.createElement("button");
    button5.textContent = "5";
    button5.classList.add("buttonRate");
    button5.addEventListener('mouseenter', () => {
        button5.classList.toggle('active5');
        console.log('Vous avez mis la note de 5 !')
    })
     button5.addEventListener('mouseleave', () => {
    })
    divButtons.appendChild(button4);
    divButtons.appendChild(button5);

    const buttonSubmit = document.createElement("button");
    buttonSubmit.textContent = "SUBMIT";
    buttonSubmit.classList.add("buttonSubmit");
    buttonSubmit.addEventListener('click', () => {
        console.log('Note soumise')
    })
    container.appendChild(buttonSubmit);

}

export { initRating, }
