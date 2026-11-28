// Payload delivery helpers for the PSPulse 9.xx host.
// Keep this file ES5-compatible for the PS4 browser.

var LoadedMSG = "Payload cargado.";
var payloadRequestInFlight = false;

function xhrSucceeded(req) {
    return req.status === 200 || req.status === 304 || (req.status === 0 && req.response);
}

function getPayload(payload, onLoadEndCallback) {
    var req = new XMLHttpRequest();
    req.open('GET', payload, true);
    req.responseType = 'arraybuffer';
    req.timeout = 15000;
    req.onload = function (event) {
        if (onLoadEndCallback) onLoadEndCallback(req, event);
    };
    req.onerror = function (event) {
        if (onLoadEndCallback) onLoadEndCallback(req, event);
    };
    req.ontimeout = req.onerror;
    req.send();
}

function sendPayload(url, data, onLoadEndCallback) {
    var req = new XMLHttpRequest();
    req.open('POST', url, true);
    req.timeout = 15000;
    req.onload = function (event) {
        if (onLoadEndCallback) onLoadEndCallback(req, event);
    };
    req.onerror = function (event) {
        if (onLoadEndCallback) onLoadEndCallback(req, event);
    };
    req.ontimeout = req.onerror;
    req.send(data);
}

function setPayloadStatus(message) {
    var status = document.getElementById('msgs2');
    if (status) status.innerHTML = message;
}

function finishPayloadRequest() {
    payloadRequestInFlight = false;
}

function Loadpayloadonline(PLfile) {
    window.payload_path = PLfile;
    if (typeof window.toogle_payload === 'function') {
        window.toogle_payload(PLfile);
    } else {
        setPayloadStatus('Run the jailbreak first, then select this payload again.');
    }
}

function fallbackToExploitLoader(PLfile) {
    finishPayloadRequest();
    Loadpayloadonline(PLfile);
}

function Loadpayloadlocal(PLfile) {
    if (payloadRequestInFlight) {
        alert('Ya hay otra solicitud de payload en curso.');
        return;
    }

    payloadRequestInFlight = true;
    setPayloadStatus('Checking GoldHEN BinLoader...');

    var statusReq = new XMLHttpRequest();
    statusReq.open('GET', 'http://127.0.0.1:9090/status', true);
    statusReq.timeout = 1800;
    statusReq.onload = function () {
        var responseJson;
        try {
            responseJson = JSON.parse(statusReq.responseText || '{}');
        } catch (e) {
            fallbackToExploitLoader(PLfile);
            return;
        }

        if (!xhrSucceeded(statusReq) || responseJson.status !== 'ready') {
            if (responseJson.status === 'busy') {
                finishPayloadRequest();
                alert('No se puede cargar el payload porque el servidor BinLoader está ocupado.');
            } else {
                fallbackToExploitLoader(PLfile);
            }
            return;
        }

        setPayloadStatus('Cargando el archivo del payload...');
        getPayload(PLfile, function (payloadReq) {
            if (!xhrSucceeded(payloadReq) || !payloadReq.response) {
                fallbackToExploitLoader(PLfile);
                return;
            }

            setPayloadStatus('Enviando el payload a GoldHEN...');
            sendPayload('http://127.0.0.1:9090', payloadReq.response, function (sendReq) {
                finishPayloadRequest();
                if (xhrSucceeded(sendReq)) {
                    if (typeof window.awaitpl === 'function') window.awaitpl();
                } else {
                    setPayloadStatus('Falló el envío del payload. Volvé a intentarlo.');
                }
            });
        });
    };
    statusReq.onerror = function () { fallbackToExploitLoader(PLfile); };
    statusReq.ontimeout = statusReq.onerror;
    statusReq.send();
}

function loadPayloadWithConfirmation(file, label, question) {
    if (!confirm(question)) return;
    LoadedMSG = label + ' Payload cargado.';
    Loadpayloadlocal(file);
}

function load_PSFreeFix() {
    loadPayloadWithConfirmation('./payloads/ps4-psfree-fix.bin', 'PSFree Fix', '¿Seguro que querés cargar el payload de corrección de PSFree?');
}
function load_app2usb() {
    loadPayloadWithConfirmation('./payloads/app2usb.bin', 'App2USB', '¿Querés cargar App2USB? Permitirá transferir aplicaciones a un dispositivo USB.');
}
function load_appcache_install() {
    loadPayloadWithConfirmation('./payloads/appcache-install.bin', 'Instalación de AppCache', '¿Querés cargar el payload de instalación de AppCache?');
}
function load_backup() {
    loadPayloadWithConfirmation('./payloads/backup.bin', 'Copia de seguridad', 'Load Backup payload? This will back up your system data.');
}
function load_disable_updates() {
    loadPayloadWithConfirmation('./payloads/disable-updates.bin', 'Bloquear actualizaciones', '¿Querés cargar el payload para bloquear las actualizaciones del sistema?');
}
function load_enable_updates() {
    loadPayloadWithConfirmation('./payloads/enable-updates.bin', 'Permitir actualizaciones', '¿Querés cargar el payload para permitir las actualizaciones del sistema?');
}
function load_ftp() {
    loadPayloadWithConfirmation('./payloads/ftp.bin', 'Servidor FTP', '¿Querés cargar el payload del servidor FTP? Iniciará un servidor FTP en tu PS4.');
}
function load_history_blocker() {
    loadPayloadWithConfirmation('./payloads/history-blocker.bin', 'Bloqueador del historial', '¿Querés cargar el bloqueador del historial del navegador?');
}
function load_ps4debug() {
    loadPayloadWithConfirmation('./payloads/ps4debug.bin', 'PS4Debug', '¿Querés cargar PS4Debug? Activará las funciones de depuración.');
}
function load_pup_decrypt() {
    loadPayloadWithConfirmation('./payloads/pup-decrypt.bin', 'Descifrado PUP', '¿Querés cargar el descifrador PUP? Permitirá descifrar archivos de actualización de PS4.');
}
function load_restore() {
    loadPayloadWithConfirmation('./payloads/restore.bin', 'Restauración', '¿Querés cargar el payload de restauración? Se restaurarán los datos del sistema.');
}
function load_rif_renamer() {
    loadPayloadWithConfirmation('./payloads/rif-renamer.bin', 'Renombrar RIF', '¿Querés cargar la herramienta para renombrar RIF? Administra archivos de licencia.');
}
function load_webrte() {
    loadPayloadWithConfirmation('./payloads/WebRTE_900.bin', 'WebRTE', '¿Querés cargar WebRTE? Activará las funciones de edición en tiempo real.');
}

window.getPayload = getPayload;
window.sendPayload = sendPayload;
window.Loadpayloadlocal = Loadpayloadlocal;
window.Loadpayloadonline = Loadpayloadonline;
window.load_PSFreeFix = load_PSFreeFix;
window.load_app2usb = load_app2usb;
window.load_appcache_install = load_appcache_install;
window.load_backup = load_backup;
window.load_disable_updates = load_disable_updates;
window.load_enable_updates = load_enable_updates;
window.load_ftp = load_ftp;
window.load_history_blocker = load_history_blocker;
window.load_ps4debug = load_ps4debug;
window.load_pup_decrypt = load_pup_decrypt;
window.load_restore = load_restore;
window.load_rif_renamer = load_rif_renamer;
window.load_webrte = load_webrte;
