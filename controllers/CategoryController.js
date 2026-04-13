import CategoryService from '../services/CategoryService.js'


class CategoryController{
async  index (req, res){
    try{

    const categorias  = await CategoryService.getAllCategories();
    res.json(categorias);
}catch (error) {
    console.log(error);
    return res.status(500).json({error: "erro ao buscar categorias)"})
}
}

async  store(req, res){
    try{
const categorias = req.body;

await CategoryService.createCategories(categorias);
res.status(201).json({message: "categorias cadastrado com sucesso!"})
    }catch (error) {
        res.status(500).json({error: "Erro ao criar categorias"})
    }
}

async  update(req, res){
    try{
    const {id} = req.params;
    const categorias = req.body;

    await CategoryService.updateCategories(id, categorias);
    res.status(201).json({error: "categorias atualizado com sucesso!"})
    }catch (error){
res.json ({error: "Erro ao atualizar categorias!"})
    }
}




async  destroy(req, res) {
    try{
        const{id} = req.params;

        await CategoryService.deleteCategories(id)
        res.status(200).json({message: "categorias removido com sucesso!"})
    }catch (error){
        res.json({message: "Erro ao remover categorias!"})
    }
}
}

export default new CategoryController()