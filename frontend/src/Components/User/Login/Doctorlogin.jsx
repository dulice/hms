import React from "react";
import { TextField, Button, Grid, Typography, Container } from "@mui/material";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginAsync } from "../slices/Loginslice";
import { Form, Formik, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { Box } from "@mui/system";
import axios from "axios";
import Image from "mui-image";
import loginImg from "../assets/doctor.jpg";

function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };

  const onSubmit = async (values) => {
    // console.log(values);
    try {
      const response = await axios.post(
        "http://localhost:8080/doctorsignin",
        values
      );
      console.log(response.data);

      if (response.status === 200) {
        localStorage.setItem("jwt", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("is_doctor", response.data.user.is_doctor);
        if (response.data.user.is_doctor === true) {
          toast.success("login successfully");

          navigate("/");
          window.location.reload("true");
        }
      } else {
        toast.error("login failed");
      }
    } catch (error) {
      console.log(error.message);
      toast.error("login failed");
    }
  };

  const validationSchema = yup.object({
    email: yup.string().required("email must be required"),
    password: yup.string().required("Password must be required"),
  });

  return (
    <>
      <Container
        maxWidth="md"
        sx={{ mx: "auto", height: "calc(100vh - 80px)", overflow: "hidden" }}>
        <Grid container sx={{ height: "100%" }}>
          <Grid size={{ xs: 12, sm: 5 }}>
            <Box>
              <Container
                sx={{
                  marginTop: "100px",
                }}>
                <Typography variant="h6" color="primary">
                  Welcome Back!
                </Typography>
                <Typography variant="h4" align="center" gutterBottom>
                  Doctor Login
                </Typography>
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={onSubmit}>
                  <Form>
                    <Grid sx={{}} container spacing={2}>
                      <Grid size={{ xs: 12 }}>
                        <Field
                          as={TextField}
                          type="text"
                          label="email"
                          variant="outlined"
                          name="email"
                          fullWidth
                        />
                        <Box sx={{ color: "red" }}>
                          <ErrorMessage name="email" />
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Field
                          as={TextField}
                          type="password"
                          label="Password"
                          variant="outlined"
                          name="password"
                          fullWidth
                        />
                        <Box sx={{ color: "red" }}>
                          <ErrorMessage name="password" />
                        </Box>
                      </Grid>

                      <Grid size={{ xs: 12 }}>
                        <Button
                          type="submit"
                          variant="contained"
                          color="primary"
                          fullWidth>
                          Login
                        </Button>
                      </Grid>
                      <Typography variant="subtitle2">
                        Don't have an account{" "}
                        <Link to="/Signup">Signup here.</Link>
                      </Typography>
                    </Grid>
                  </Form>
                </Formik>
              </Container>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 7 }} sx={{ height: "100%" }}>
            <img
              src={loginImg}
              style={{
                height: "100%",
                width: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default LoginForm;
