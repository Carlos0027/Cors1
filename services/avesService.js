//son aquellos que van a tener las consultas a los modelos ORMs
//SELECT * FROM Aves WHERE id=1
const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

const aveService = {
    async traerAves(){
        const avecitas = await prisma.aves.findMany();
        return aves;
    }
}
module.exports = aveService;
