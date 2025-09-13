import React from "react";
import { useEffect } from "react";
import DoctorCard from "./Doctorcard";
import { Container, Grid, Typography } from "@mui/material";
import Loading from "../../Loading";
import { getdoctor } from "../../slices/getDoctor";
import { useDispatch, useSelector } from "react-redux";

const Doctor = () => {
  const dispatch = useDispatch();
  const datas = useSelector((state) => state.doctor);
  const { doctor, isLoading, error } = datas;

  useEffect(() => {
    dispatch(getdoctor());
  }, []);

  return (
    <>
      <Loading isloading={isLoading} />
      <Container maxWidth="lg" sx={{ mb: 4 }}>
        <Typography
          sx={{
            textAlign: "center",
            fontSize: "30px",
            fontWeight: "bold",
            color: "black",
            my: 4,
          }}>
          OUR DOCTORS
        </Typography>
        <Grid container spacing={2}>
          {doctor?.doctors?.map((item) => {
            return (
              <Grid key={item._id} size={{ xs: 12, sm: 6, md: 3 }}>
                <DoctorCard item={item} />
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </>
  );
};

export default Doctor;
