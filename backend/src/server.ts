import express from "express";
import cors from "cors";

interface Favorite {
  id: number
  name: string,
  region: string,
  zipCode: string,
};

const PORT: number = 4000;
const app = express();
const favorites: Favorite[] = [];
let id: number = 1;

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`Server is up running on port ${PORT}`);
});

// GET /favorites - returns a list of favorite items
app.get("/favorites", (req, res) => {
  res.status(200).json(favorites);
});

// POST /favorites - adds a new favorite item
app.post("/favorites", (req, res) => {
  const data = req.body;
  if (!data.name || !data.region || !data.zipCode) {
    res.status(400).send("Missing fields for a new favorite item.");
    return;
  }

  // handle duplicates
  for (const favorite of favorites) {
    if (favorite.zipCode === data.zipCode) {
      res.status(200).json(favorite);
      return;
    }
  }

  const newItem: Favorite = {
    id: id++,
    name: data.name,
    region: data.region,
    zipCode: data.zipCode,
  }
  favorites.push(newItem);
  res.status(200).json(newItem); // send data back to user
});

// DELETE /favorites/:id - deletes a favorite item by id
app.delete("/favorites/:id", (req, res) => {
  const { id } = req.params;
  // check if id is a number
  const idToDelete = Number(id);
  if (isNaN(idToDelete)) {
    res.status(400).send("Invalid ID number.");
    return
  }

  // find index
  const index = favorites.findIndex(item => item.id === idToDelete);
  if (index === -1) {
    res.status(400).send(`Id ${id} does not exist.`);
    return;
  }
  // remove favorite
  favorites.splice(index, 1);
  res.status(200).send(`Successfully removed favorite item with id ${id}!`);
});