const urlAtual = window.location.href.split('/')
export const environment = {
  ambiente: 'protheus',
  url: urlAtual[0]+'//'+ urlAtual[2]+'/app-root'
};
