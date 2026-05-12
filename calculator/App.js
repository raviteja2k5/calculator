var dis = document.getElementById("dis");
function add(value) {
    dis.value+=value;
}
function cd() {
    dis.value = "";
}
function del() {
    dis.value=dis.value.slice(0,-1);
}
function cal() {
        dis.value = eval(dis.value);
}

