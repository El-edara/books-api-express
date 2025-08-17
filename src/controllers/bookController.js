import BookModel from "../models/Book.js";

// Get all Books (with search + pagination)
export const getBooks = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;

    const query = search ? { title: { $regex: search, $options: "i" } } : {};

    // Pagination
    const skip = (page - 1) * limit;
    const books = await BookModel.find(query).skip(skip).limit(+limit);

    // Get total count
    const total = await BookModel.countDocuments(query);

    res.json({
      books,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error("Error fetching books:", error);
    return res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

// Get single book
export const getBook = async (req, res) => {
  const { id } = req.params;
  const book = await BookModel.findById(id);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json(book);
};

// Add new book
export const addBook = async (req, res) => {
  const { title, author, year, pages } = req.body;
  const book = new BookModel({
    title,
    author,
    year: year || null,
    pages: pages || null,
  });
  await book.save();
  res.status(201).json(book);
};

// Update book
export const updateBook = async (req, res) => {
  const { id } = req.params;
  const body = req.body;
  const book = await BookModel.findByIdAndUpdate(id, body, { new: true });
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
};

// Delete book
export const deleteBook = async (req, res) => {
  const { id } = req.params;
  const book = await BookModel.findByIdAndDelete(id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json({ message: "Book Deleted ✅" });
};
