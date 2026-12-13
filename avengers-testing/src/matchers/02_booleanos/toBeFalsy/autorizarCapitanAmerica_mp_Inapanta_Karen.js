function autorizarDespegueVuelo(combustible, señalRadar) {
  return combustible >= 75 && señalRadar >= 80;
}

module.exports = { autorizarDespegueVuelo };