import ProductModel from "../models/ProductModel.js";
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryRepository from "../repositories/CategoryRepository.js";
import { validarCamposObrgatorios, validarPreco, validarEstoque} from "../Validators/product.validator.js"




class ProductService{

    async listar(){
        return await ProductRepository.getAll()
    }

    async criarProduto(data){
        validarCamposObrgatorios(data)
        validarPreco(data)
        validarEstoque(data)

        //getById (idCorreto)
        // Vai me retornar todas as informações da categoria!
       let categoria = await CategoryRepository.getById(data.categoria_id)

       if (!categoria){
        throw new Error ("Categoria não existe!")
       }
    
       if(categoria.status === 0){
        throw new Error ("Não é possivel cadastrar produto em catgeoria desativada!")
       }
       

     
       if(data.destaque){
        const VerificarDestaque = await ProductRepository.countDestaques()

        if(VerificarDestaque >= 5 ){
            throw new Error("Limite de produtos em destaque foi atingido!")
        }
       }

        //MODEL -> Cuida da estrutura dos dados
       const Produto = new ProductModel(data)

       //Repository -> cuida do banco ( INSERT, UPDATE, SELECT)
       return await ProductRepository.CreateProduct(Produto)

        
    }



    async atualizar(id,data){
        if(!id){
            throw new Error("ID do produto é obrigatorio")
        }

        const produtoAtual = await ProductRepository.getById(id)

        if(!produtoAtual){
            throw new Error ("Produto não encontrado!")
        }

        if (data.categoria_id){
            const categoria = await CategoryRepository.getById(data.categoria_id)

            if(!categoria || categoria.status === 0){
                throw new Error("Categoria inválida ou desativada!")
            }
        }

        validarCamposObrgatorios(data)
        validarPreco(data)
        validarEstoque(data)

         if(data.destaque && !produtoAtual.destaque){
        const totalDestaque = await ProductRepository.countDestaques()

        if(totalDestaque >= 5 ){
            throw new Error("Limite de produtos em destaque foi atingido!")
        }
       }
        const produto = new ProductModel(data)


       return await ProductRepository.updateProduct(id, produto)

    }
    async deletar (id){
        if(!id){
            throw new Error ("ID do produto é obrigatorio")
        }
        return await ProductRepository.deleteProduct(id)
    }
    
}

export default new ProductService();