function reservar(){
    let nombre = document.getElementById('nombre').value;
    let correo = document.getElementById('correo').value;
    let fecha = document.getElementById('fecha').value;
    let hora = document.getElementById('hora').value;
    let personas = document.getElementById('personas').value;

    if(!nombre || !correo || !fecha || !hora || !personas){ 
        alert('EPAAA, se le olvida poner algo, no?');
    }
    else{
        alert('Su reserva esta hecha.');
    }
}