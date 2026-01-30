import { Request, Response } from "express";
import express from "express";

const app = express();
app.use(express.json());


interface book {
    id: number;
    title: string;
    ISBN: string;
    type: string;
    stock: number;
    sku ?: string;
}

const stockbook: book[] = [];  //base de données static 
let idCounter = 1; //id de livre unique genéré automatiquement 

const AddBook = (req: Request, res: Response) => {       // fonction pour ajouter un livre 
    const { title, ISBN, type, stock} = req.body;

    if (!title || !ISBN || !type === undefined) {        
        return res.status(400).json({ error: "Titre, ISBN et Type sont des éléments requis" });   // obligation de mettre un titre, un isbn et un type
    }

    if (stock < 0){
        return res.status(400).json({ error: "Le stock ne peut pas être négatif" });        // Protection anti stock negatif
    }

    const newBook: book = {
        id: idCounter++,
        title,
        ISBN,
        type,
        stock,
        sku: undefined,
    };
    
    stockbook.push(newBook);
    return res.status(201).json(newBook);
};


const getAllBooks = (req: Request, res: Response) => {   // fonction pour récupérer tous les livres
    res.json(stockbook);
};

const updatestock = (req: Request, res: Response) => {   // fonction pour mettre à jour le stock d'un livre
    const bookId = parseInt(req.params.id as string, 10);
    const { adjustement } = req.body;

    const book = stockbook.find((b) => b.id === bookId);

    if (!book) {
        return res.status(404).json({ error: "Livre non trouvé" });
    }


    const newStock = book.stock + adjustement;   // fonction de mise a jour du stock
    if (newStock < 0) {
        return res.status(400).json({ error: "Le stock ne peut pas être négatif" });   
    }

    book.stock = newStock;
    res.json({ message: "Stock mis à jour avec succès", book });

};

// routes des api 
app.get("/api/books", getAllBooks);
app.post("/api/books", AddBook);
app.patch("/api/books/:id/stock", updatestock);


//serveur
const port = 3000;
app.listen(port, () => {
    console.log(`Serveur en cours d'exécution sur le port ${port}`);
});