// No interpreter, subprocess or network access. Every unhandled input gets
// a local, fictional reply, even if the command lives only on a visitor's PC.
export const commands=('help whoami skills ls lynx clear history date pwd contact game matrix coffee night nba cat sudo cd mkdir rm cp mv touch find chmod chown open grep git npm python curl echo man vim ssh ps top ping kill make docker brew bash zsh').split(' ');
export const shortcuts={ayuda:'help',habilidades:'skills',limpiar:'clear',contacto:'contact',fecha:'date',historial:'history','quien soy':'whoami','quién soy':'whoami',juego:'game',jugar:'game',play:'game',arcade:'game','token drop':'game',cls:'clear'};
export function commandKey(raw){
  const text=raw.trim().toLowerCase().replace(/\s+/g,' ');
  return Object.hasOwn(shortcuts,text)?shortcuts[text]:text;
}
const groups=[
 ['sudo su doas runas root admin chmod chown chgrp passwd useradd usermod', 'Solo Lynx tiene permisos de administrador.', 'Only Lynx has admin rights.'],
 ['rm rmdir del erase shred mkfs dd format unlink trash wipe diskutil', 'Lynx escondió el disco de arranque.', 'Lynx hid the startup disk.'],
 ['shutdown reboot poweroff halt restart exit logout quit kill killall pkill systemctl', '¡Acabo de encender el Macintosh!', 'I just turned this Macintosh on!'],
 ['git gh svn hg npm pnpm yarn bun npx pip pip3 brew apt dnf cargo gem composer make cmake', 'El disquete está lleno.', 'The floppy disk is full.'],
 ['curl wget ssh scp sftp ftp ping telnet nslookup dig ipconfig ifconfig netstat nc rsync traceroute', 'Alguien está usando el teléfono. Módem ocupado.', 'Someone is on the phone. Modem busy.'],
 ['cd pushd popd tree mkdir touch find locate mv cp tar zip unzip ln mount df du dir open explorer start', 'Esta carpeta solo existe en la imaginación de Lynx.', 'This folder only exists in Lynx’s imagination.'],
 ['vi vim nvim nano emacs code ed sed awk cat less more head tail grep rg sort uniq wc echo printf man', 'Se acabó la tinta de la pantalla.', 'The screen is out of ink.'],
 ['python python3 node nodejs ruby perl php java gcc go rustc docker kubectl bash sh zsh fish pwsh powershell cmd', 'Necesito un poco más de RAM para eso.', 'I need a little more RAM for that.'],
 ['ps top htop jobs uname neofetch tasklist free uptime env set export systeminfo lsof', 'El único proceso activo es una siesta de Lynx.', 'The only process running is Lynx taking a nap.']
];
const replies=new Map(groups.flatMap(([words,es,en])=>words.split(' ').map(w=>[w,[es,en]])));
export function simulatedReply(text,en){
  const first=text.split(/\s+/)[0].split(/[\\/]/).pop().replace(/\.exe$/,'');
  const pair=replies.get(first);
  const joke=pair?pair[en?1:0]:en?'Lynx kept that command for the full version. Type help.':'Lynx se reservó ese comando para la versión completa. Escribe ayuda.';
  return (en?'Nice try. ':'Buen intento. ')+joke;
}
