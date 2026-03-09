function contactar(){
    let nombre = document.getElementById('nombre').value;
    let correo = document.getElementById('correo').value;
    let mensaje = document.getElementById('mensaje').value;

    if(!nombre || !correo || !mensaje){
        alert('EPAAA, se le olvida poner algo, no?');
    }
    else{
        alert('Epa, ya logro enviar esa vaina. Pronto lo contactaremos a ver');
    }
}