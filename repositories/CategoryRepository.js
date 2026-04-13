import pool from "../database/connection.js"

class CategoryRepository{
    async   getById(id) {
   const [rows] = await pool.query(`SELECT * FROM categorias WHERE id = ?`, [id])
   return rows[0]
}  

async  updateStatus(id) {
    const [rows] = await pool.query(`UPDATE categorias SET status = ? WHERE id = ?`,[status, id])
   return rows
}

async  getAllCategories(){

   const [rows] = await pool.query ('SELECT * FROM categorias ')

return rows;
}


async  createCategories(categoria){
   
   const[result] =  await pool.query(`INSERT INTO  categorias (
      nome, descricao, status) VALUES (?, ?, ?)`, [categoria.nome, categoria.descricao, categoria.status])

return result.insertId

}

async  updateCategories(id, categorias) {
   const {
      nome, 
      descricao
       
         } = categorias;

      const [result] = await pool.query(`UPDATE Categorias SET
         nome = ?,
         descricao = ?
         WHERE id = ?
         `, [
      nome, 
      descricao,
      id
   ])

   return result.affectedRows;

}

async  deleteCategories(id) {
    
   const [result] = await pool.query (`DELETE FROM categorias WHERE id = ?`,[id])
      return result.affectedRows;
}
}
export default new CategoryRepository()