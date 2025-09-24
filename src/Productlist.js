import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

export default ProductList = () => {
  React.useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const [products, setProducts] = useState([]);
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>ID</TableCell>\
        <TableCell>title</TableCell>
        <TableCell>Category</TableCell>
        <TableCell>price</TableCell>
      </TableRow>
      <TableBody>
        {products.map((product) => (
          <TableRow>
            <TableCell>{product.id}</TableCell>
            <TableCell>{product.title}</TableCell>
            <TableCell>{product.category}</TableCell>
            <TableCell>{product.price}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </TableHead>
  </Table>;
};
