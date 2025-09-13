import React from "react";
import { Avatar, Grid, Typography, Box } from "@mui/material";
import Departments from "./Departments";
import h1_hero from "../../assets/h1_hero.png";

import Image from "mui-image";
import Gallery from "./Gallery";
import Hero from "./Hero";
import { departments } from "../../../constants/departments";
import { FormatQuote } from "@mui/icons-material";
import { pink } from "@mui/material/colors";

const Homepage = () => {
  return (
    <>
      <Hero />

      <Box sx={{ maxWidth: "md", p: 4, margin: "auto" }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            my: 4,
          }}>
          Our Healthcare Department
        </Typography>
        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          {departments.map((item, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
              <Departments Item={item} />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Grid
        container
        maxWidth="md"
        sx={{ margin: "auto", display: "flex", alignItems: "center", px: 2 }}>
        <Grid size={{ xs: 12, sm: 5 }} sx={{ position: "relative" }}>
          <Image
            src={h1_hero}
            style={{
              width: 300,
              height: 300,
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          <Avatar
            sx={{
              position: "absolute",
              right: "15%",
              bottom: "5%",
              backgroundColor: pink[500],
            }}>
            <FormatQuote />
          </Avatar>
        </Grid>
        <Grid size={{ xs: 12, sm: 7 }} sx={{ mt: 4 }}>
          <Typography
            sx={{ fontSize: "24px", color: "black", fontStyle: "italic" }}>
            “I am at an age where I just want to be fit and healthy our bodies
            are our responsibility! So start caring for your body and it will
            care for you. Eat clean it will care for yout hard.”
          </Typography>
        </Grid>
      </Grid>
      {/* 
      <Grid
        container
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "60px",
          borderRadius: "40px",
          gap: "10px",
          position: "relative",
        }}>
        <Grid
          container
          sx={{
            minHeight: "80vh",
          }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Image
              src={h1_hero}
              shift="top"
              distance="2rem"
              shiftDuration={320}
              fit="cover"
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </Grid>

          <Grid
            size={{ xs: 12, md: 7 }}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              gap: 6,
              backgroundColor: "#ccff99",
              zIndex: 2,
            }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
              }}>
              <Typography
                sx={{
                  width: "500px",
                  marginTop: "50px",
                  fontSize: "30px",
                  fontStyle: "italic",
                  color: "black",
                }}>
                “I am at an age where I just want to be fit and healthy our
                bodies are our responsibility! So start caring for your body and
                it will care for you. Eat clean it will care for yout hard.”
              </Typography>

              <Avatar
                alt="Remy Sharp"
                src="/static/images/avatar/1.jpg"
                sx={{ width: 56, height: 56 }}
              />
            </Box>
          </Grid>
        </Grid>
      </Grid> */}

      <div>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            my: 4,
          }}>
          Our Gallery
        </Typography>
        <Gallery />
      </div>
    </>
  );
};

export default Homepage;
