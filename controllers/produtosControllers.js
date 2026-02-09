import Produto from '../models/produtos.js'

async function index (req, res){
    try{
    const produtos  = await Produto.getAllProducts();
    res.json(produtos);
}catch (error) {
    console.log(error);
    return res.status(500).json({error: "erro ao buscar produtos)"})
}
}

async function store(req, res){
    try{
const produto = req.body;

await Produto.CreateProduct(produto);
res.status(201).json({message: "produto cadastrado com sucesso!"})
    }catch (error) {
        res.status(500).json({error: "Erro ao criar produto"})
    }
}

async function update(req, res){
    try{
    const {id} = req.params;
    const produto = req.body;

    await Produto.updateProduct(id, produto);
    res.status(201).json({error: "Produto atualizado com sucesso!"})
    }catch (error){
res.json ({error: "Erro ao atualizar produto!"})
    }
}

async function destroy(req, res) {
    try{
        const{id} = req.params;
        await Produto.deleteProduct(id);
        res.status(200).json({message: "produto removido com sucesso!"})
    }catch (error){
        res.json({message: "Erro ao remover produto!"})
    }
}

export default{index, store, update, destroy}