// function fetchButtons(){
//     const btnUrl = "https://openapi.programming-hero.com/api/levels/all";
//     let btnArea = document.getElementById("learn-buttons");

//     fetch(btnUrl)
//         .then(res => res.json())
//         .then(buttons => {
//             for(let i = 0; i < buttons.data.length; i++){
//                 btnArea.innerHTML += `
//                     <a id="lesson-${buttons.data[i].level_no}" class="btn text-[#422AD5] border-[#422AD5] bg-transparent"><i class="fas fa-book-open"></i> Lesson - ${buttons.data[i].level_no} </a>
//                 `;
//             }
//     });


//     document.getElementById("lesson-9").addEventListener("click", function(){
//         console.log("Hello");
//     });
// }

// // document.getElementById("lesson-9").addEventListener("click", function(){
// //     console.log("Hello");
// // });


// fetchButtons();







function fetchButtons(){

    const btnUrl = "https://openapi.programming-hero.com/api/levels/all";
    let btnArea = document.getElementById("learn-buttons");

    fetch(btnUrl)
        .then(res => res.json())
        .then(buttons => {
            for(let i = 0; i < buttons.data.length; i++){
                btnArea.innerHTML += `
                    <a onclick="loadLesson(${buttons.data[i].level_no})" class="btn text-[#422AD5] border-[#422AD5] bg-transparent"><i class="fas fa-book-open"></i> Lesson - ${buttons.data[i].level_no} </a>
                `;
            }
    });
};

function loadLesson(id){
    console.log("Clicked", id);
    let deleteDefault = document.getElementById("selected-lesson-id");
    deleteDefault.innerHTML = "";

    let currentLevel = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(currentLevel)
        .then(res => res.json())
        .then (jsonData => {
            console.log("Length: ", jsonData.data.length);
            if(jsonData.data.length === 0){
                console.log("There is no data");
                deleteDefault.innerHTML = "";
                deleteDefault.innerHTML += `
                    <div id="default-Lessons" class="default-lesson flex flex-col gap-3 py-10 col-end-3">
                        <span class="text-gray-400 text-sm font-bangla">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</span>
                        <p class="text-[#181818] text-4xl font-bangla font-semibold">নেক্সট Lesson এ যান</p>
                    </div>
                `
            } else{
                console.log("Data Length: ", jsonData.data.length);

                deleteDefault.innerHTML = "";
                for(let i = 0; i < jsonData.data.length; i++){
                    deleteDefault.innerHTML += `
                        <div class="single-word bg-white p-5 flex flex-col gap-4 rounded-xl">
                            <h3 class="font-semibold text-2xl">${jsonData.data[i].word}</h3>
                            <span class="text-sm">Meaning /Pronounciation</span>
                            <p class="font-bangla text-2xl text-[#18181B] font-semibold mb-10">"${jsonData.data[i].meaning} / ${jsonData.data[i].pronunciation}"</p>

                            <div class="down-section flex flex-row justify-between mx-5 ">
                                <div class="info bg-[rgba(26,144,255,0.1)] w-10 h-10 text-center rounded-lg">
                                    <i class="fa-solid fa-circle-info text-xl my-2.5 text-[#374957]"></i>
                                </div>

                                <div class="sound bg-[rgba(26,144,255,0.1)] w-10 h-10 text-center rounded-lg">
                                    <i class="fa-solid fa-volume-high text-xl my-2.5 text-[#374957]"></i>
                                </div>
                            </div>
                        </div>
                `

                    console.log(jsonData.data[i].word);

                }

            }
        })

};



fetchButtons();