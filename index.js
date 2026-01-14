document.addEventListener('DOMContentLoaded', () => {
  const thumbnail = document.querySelector('.thumbnail');
  const thumbnail1 = document.getElementById('thumbnail1')
  const thumbnail2 = document.getElementById('thumbnail2')
  const thumbnail3 = document.getElementById('thumbnail3')
  const thumbnail4 = document.getElementById('thumbnail4')
  const overlay = document.getElementById('imgOverlay');
  const overlayImg = document.getElementById('overlayImg');
  const downloadBtn = document.getElementById('downloadBtn');
  const closeBtn = document.querySelector('.close-btn');

  const btn1 = document.getElementById('btn1');
  const btn2 = document.getElementById('btn2');
  const btn3 = document.getElementById('btn3');
  const btn4 = document.getElementById('btn4');
  const btn5 = document.getElementById('btn5');
  const btn6 = document.getElementById('btn6');
  const div1 = document.getElementById('div1');
  const div2 = document.getElementById('div2');
  const div3 = document.getElementById('div3');
  const div4 = document.getElementById('div4');
  const div5 = document.getElementById('div5');
  const div6 = document.getElementById('div6');
  console.log(btn1, btn2, div1, div2);

  const btnList= [btn1, btn2, btn3, btn4, btn5, btn6];
  const divList= [div1, div2, div3, div4, div5, div6];
  const thumnailList = [thumbnail1, thumbnail2, thumbnail3, thumbnail4]


  thumnailList.forEach((thumb)=>{
    thumb.addEventListener('click', () => {
    overlay.style.display = 'flex';
    overlayImg.src = thumb.src;
    downloadBtn.href = thumb.src;
  });
  })
  

  closeBtn.addEventListener('click', () => {
    overlay.style.display = 'none';
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.style.display = 'none';
    }
  });


    console.log(btnList, divList);
     btnList.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        divList.forEach((div, divIndex) => {
            console.log('divIndex:', divIndex, 'index:', index);
            if (divIndex === index) {
                div.style.display = 'block';
                btn.classList.add('active');
            }else {
                div.style.display = 'none';
                btnList.forEach((b, bIndex) => {
                    if (bIndex === divIndex) {
                        b.classList.remove('active');
                    }
                });
            }
        })
        // divList[index].style.display = 'block';
    //   divList.forEach((div, divIndex) => {
    //     if (divIndex === index) {
    //       div.style.display = 'block';
    //     } else {
    //       div.style.display = 'none';
    //     }
    //   });
    });
  });

 
});
