const memories = {

    memory1: {

        date: "31 MAY 2026",

        title: "วันที่เราเริ่มคุยกัน 💌",

        image: "images/first-chat.jpg",

        text:
            "เรื่องราวของเราเริ่มต้นจากวันที่เค้าแอบเล็งชีสมานาน แล้วมีความเสร่อของนายคนนึงที่ไปฟอลไพรเวทผู้หญิงคนนึง จนชีสทักมาให้เอาไพรเวทไอจีไปแลก แต่เค้าไม่มี เลยกลายเป็นว่าคุยกันยาวเลย ❤️"

    },


    memory2: {

        date: "02 JUNE 2026",

        title: "โทรกันครั้งแรก 🎸",

        image: "images/first-call.jpg",

        text:
            "วันที่เราโทรกันครั้งแรก เค้าเล่นกีตาร์เพลงคิดถึงฉันมั้ยเวลาที่เธอให้ชีสฟัง เป็นอีกหนึ่งวันที่เค้าจำได้ดีมาก ❤️"

    },


    memory3: {

        date: "05 JUNE 2026",

        title: "เดทแรกของเรา 💕",

        image: "images/first-date.jpg",

        text:
            "เค้าไปรับชีสที่หน้าโรงเรียน แล้วเราไปสยามกัน ไปถ่ายโฟโต้บูทด้วยกัน และวันที่สำคัญที่สุดคือเค้าได้ขอชีสเป็นแฟนกลาง MBK ชั้นสอง 🥹❤️"

    },


    memory4: {

        date: "09 JUNE 2026",

        title: "เดทครั้งที่ 2 🎤",

        image: "images/date2.jpg",

        text:
            "เค้าเอาสกุชชี่ไปเซอร์ไพรส์ชีส แล้วเราตั้งใจว่าจะไปปั่นเป็ดที่สวนเบญ แต่สุดท้ายไม่ได้ปั่น เลยไปจบที่คาราโอเกะที่เซ็นทรัลลาดพร้าว 💕"

    },


    memory5: {

        date: "12 JUNE 2026",

        title: "เดทครั้งที่ 3 🍿",

        image: "images/date3.jpg",

        text:
            "เค้าไปรับชีสหน้าโรงเรียนแล้วไป Major Ratchayothin ดูหนังรอบ 17:30 ชีสเลี้ยงโค้กให้เค้าด้วย 🥹 หลังหนังจบเราก็ไปกินกะเพราไก่แม็คด้วยกัน ❤️"

    },


    memory6: {

        date: "05 JULY 2026",

        title: "ครบรอบ 1 เดือน 💗",

        image: "images/anniversary.jpg",

        text:
            "ครบ 1 เดือนแล้วโว้ยยย 🥹❤️ เราไปดูหนังด้วยกันและไปถ่ายโฟโต้บูท เป็นอีกวันที่ได้เก็บรูปและความทรงจำดี ๆ ของเราไว้ด้วยกัน"

    },


    memory7: {

        date: "11 JULY 2026",

        title: "วันเกิดชีส 🎂",

        image: "images/birthday.jpg",

        text:
            "วันนี้เป็นวันเกิดของชีสจริง ๆ 🎂 เดิมทีเราควรจะไปคาเฟ่ด้วยกัน แต่ชีสต้องกลับนครนายก ถึงไม่ได้ไปด้วยกัน แต่เค้าก็ไม่โกรธเลย ขอให้ชีสมีความสุขมาก ๆ นะ 🩷"

    },


    memory8: {

        date: "01 AUGUST 2026",

        title: "เดทสุดยาวของเรา 🎮",

        image: "images/date7.jpg",

        text:
            "เราไป Meetup Mingle Cafe & Games เล่น PS5 2 ชั่วโมง เค้าสั่งมิ้นท์โกโก้ ส่วนชีสสั่งโกโก้ จากนั้นไปถ่ายโฟโต้บูท กินแม็ค ไปเล่นบอลที่ Supersports เซ็นลาด ร้องคาราโอเกะ และไปแดนเนรมิตถึงประมาณ 3-4 ทุ่ม แถมยังเล่นไวกิ้งด้วยกัน ชีสกรี๊ดไม่หยุดเลย 🩷✨"

    },


    memory9: {

        date: "15 AUGUST 2026",

        title: "อยุธยาด้วยกัน 🏯",

        image: "images/ayutthaya.jpg",

        text:
            "เราไปวัดมหาธาตุที่อยุธยา ไปกินก๋วยเตี๋ยวเรืออยุธยา แล้วไปแกะกะบัวที่ปทุมธานีด้วยกัน และที่พิเศษมาก ๆ คือวันนี้ได้ไปกับครอบครัวของชีสด้วย มีความสุขมาก ๆ เลย ❤️"

    }

};



function openMemory(id) {

    const memory = memories[id];


    document.getElementById(
        "memoryDate"
    ).textContent = memory.date;


    document.getElementById(
        "memoryTitle"
    ).textContent = memory.title;


    document.getElementById(
        "memoryText"
    ).textContent = memory.text;


    document.getElementById(
        "memoryImage"
    ).src = memory.image;


    document.getElementById(
        "memoryModal"
    ).style.display = "flex";


    document.body.style.overflow = "hidden";

}



function closeMemory() {

    document.getElementById(
        "memoryModal"
    ).style.display = "none";


    document.body.style.overflow = "auto";

}



window.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById(
                "memoryModal"
            );


        if (
            event.target === modal
        ) {

            closeMemory();

        }

    }
);



document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape"
        ) {

            closeMemory();

        }

    }
);