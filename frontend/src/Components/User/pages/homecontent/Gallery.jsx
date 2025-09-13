import * as React from "react";
import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";

export default function Gallery() {
  return (
    <Box sx={{ width: "100%" }}>
      <ImageList variant="masonry" cols={3} gap={8}>
        {itemData.map((item) => (
          <ImageListItem key={item.img}>
            <img
              src={`${item.img}?w=248&fit=crop&auto=format`}
              srcSet={`${item.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
              alt={item.title}
              loading="lazy"
            />
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
}

const itemData = [
  {
    img: "https://islandhospital.com/wp-content/uploads/2022/05/Angiogram-procedure-at-the-hospitals-Heart-Centre.png",
    title: "Bed",
  },
  {
    img: "https://images.squarespace-cdn.com/content/v1/64d3492af0d483774f4debbc/1710342988568-WHJ0FVY1WGBZM7G8XCS6/20171107_GCS_0263.jpg?format=1000w",
    title: "Books",
  },
  {
    img: "https://oregoncapitalchronicle.com/wp-content/uploads/2024/10/emergency-hospital-1536x1026.jpg",
    title: "Sink",
  },
  {
    img: "https://punhlainghospitals.com/wp-content/uploads/2020/12/Laboratory.jpg",
    title: "Kitchen",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJt1oTJIfCVjknKMGtwDTGqkstgrrgEij-0A&s",
    title: "Blinds",
  },
  {
    img: "https://cdn.pixabay.com/photo/2017/06/28/14/03/dental-2450751_640.jpg",
    title: "Chairs",
  },
  {
    img: "https://cdn.pixabay.com/photo/2017/10/04/09/56/laboratory-2815641_640.jpg",
    title: "Laptop",
  },
  {
    img: "https://cdn.pixabay.com/photo/2020/04/19/20/10/test-tube-5065426_640.jpg",
    title: "Doors",
  },
  {
    img: "https://cdn.pixabay.com/photo/2018/08/02/07/50/medical-procedures-3579029_640.jpg",
    title: "Coffee",
  },
  {
    img: "https://cdn.pixabay.com/photo/2014/11/12/19/25/diabetes-528678_640.jpg",
    title: "Storage",
  },
  {
    img: "https://www.navpreethospital.com/images/648473485a64f64262dae428image-1LL.jpeg",
    title: "Candle",
  },
];
