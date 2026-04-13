import CategoryModel from "../models/CategoryModel.js"
import ProductRepository from "../repositories/ProductRepository.js"
import CategoryRepository from "../repositories/CategoryRepository.js"

class CategoryService{
async desativar(id){
        if(!id || isNaN(id)){
            throw new Error("ID da categoria é obrigatorio!")
        }

        //Verificando se a categroia existe 
        const categoria = CategoryModel
    .getById(id)

        if(!categoria){
            throw new Error("Categoria não encontrada!")
        }
        
        //Desativando a categoria encintrada!
        await  CategoryService.updateStatus(id, 0)

        //Desativando produtos da categoria 
        await ProductRepository.desativarPorCategoria(id)

        return {message: "Categoria e produtos desativados com sucesso!"}
    }

async deleteCategories(id){
    const totalProdutos = await ProductRepository.countByCategoria(id)

    if (totalProdutos > 0){
        throw new Error ("Não é possivel excluir categroia com produtos vinculados")
    }

    return await CategoryRepository.deleteCategories(id)
}

 async getAllCategories(){
    return await  CategoryRepository.getAllCategories()
 }

async createCategories(CategoryModel){
    return await CategoryRepository.createCategories(CategoryModel
    
    )
}

async updateCategories(id, CategoryModel){
 return await CategoryRepository.updateCategories(id, CategoryModel

 )

}

}

export default new CategoryService();