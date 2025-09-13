import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Modal,
  Typography,
} from "@mui/material";
import Image from "mui-image";
import { styled } from "@mui/system";
import { services } from "../../constants/services";
// import './OurServicesPage.css'; // Import your CSS file

const ClampText = styled(Typography)({
  display: "-webkit-box",
  WebkitBoxOrient: "vertical",
  WebkitLineClamp: 2,
  overflow: "hidden",
  color: "gray",
});

const OurServicesPage = () => {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleOpen = (service) => {
    setSelectedService(service);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedService(null);
  };

  return (
    <>
      <Box py={4} className="services-container">
        <Container maxWidth="lg">
          <Typography py={4} variant="h4">
            Our Services
          </Typography>
          <Grid container spacing={4}>
            {services.map((service) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={service.id}>
                <Card
                  onClick={() => handleOpen(service)}
                  sx={{ borderRadius: 2 }}
                  className="service-card">
                  <CardMedia
                    component="img"
                    height="200"
                    image={service.image}
                    alt={service.title}
                  />
                  <CardContent>
                    <Typography
                      variant="h6"
                      sx={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}>
                      {service.title}
                    </Typography>
                    <ClampText>{service.description}</ClampText>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Modal open={open} onClose={handleClose}>
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 400,
                bgcolor: "background.paper",
                boxShadow: 24,
                p: 4,
              }}>
              {selectedService && (
                <>
                  <Image src={selectedService.image} />
                  <Typography variant="h6" gutterBottom>
                    {selectedService.title}
                  </Typography>
                  <p className="service-description">
                    {selectedService.description}
                  </p>
                  <Typography variant="h6" gutterBottom>
                    Features:
                  </Typography>
                  <ul>
                    {selectedService.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}
            </Box>
          </Modal>
        </Container>
      </Box>
    </>
  );
};

export default OurServicesPage;
