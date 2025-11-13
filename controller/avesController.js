const aveService = require('../services/avesService');

const avesController = {
    async traerAves(req, res){
        const avecillas = await aveService.traerAves();
        res.json(avecillas);
    }
}
module.exports = avesController;