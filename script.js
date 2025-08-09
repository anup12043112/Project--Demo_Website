var images = [ "Classes/Avi_Sir.jpg" , "Classes/Anis_Sir.jpg", "Classes/Kuldeep_Sir.jpg", "Classes/Mahfuz_Sir.jpg", "Classes/Mukhtar_Sir.jpg", "Classes/Nitesh_Sir.jpg", "Classes/Zunaid_Sir.jpg","Classes/Ritesh_Sir.jpg",];
var names = ["Mr. Avadhesh Sir","Mr. Anis Sir" ,"Mr. Kuldeep Sir" ,"Mr. Mahfuz Sir" ,"Mr. Mukhtar Sir" ,"Mr. Nitesh Sir" ,"Mr. Zunaid Sir" ,"Mr. Ritesh Sir" ];
var num = 1;
var count = 2;
var lst = images.length;
function changeTeacher(){
    var ima = document.getElementById('t-image');
    var nam = document.getElementById('t-name');
    var cnt = document.getElementById('count');
    ima.src = images[num];
    nam.innerHTML = names[num];
    cnt.innerHTML = count;
    count++
    num++;
    if(num == lst){
        num = 0;
        count = 1;
    }
        
}