import React from "react";

import { Drawer, List, Divider } from "@mui/material";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import { IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";
import { navItems } from "./Navbar";

const Drawor = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Drawer open={open} onClose={() => setOpen(false)}>
        <List>
          {navItems.map((item) => (
            <ListItemButton key={item.id} component={Link} to={item.link}>
              <ListItemText>{item.name}</ListItemText>
            </ListItemButton>
          ))}
        </List>
        <Divider />
        <List>
          <ListItemButton component={Link} to="/login">
            <ListItemText>User Login</ListItemText>
          </ListItemButton>

          <ListItemButton component={Link} to="/doctorlogin">
            <ListItemText>Doctor Login</ListItemText>
          </ListItemButton>
          <ListItemButton component={Link} to="/SignUp">
            <ListItemText>Sign up</ListItemText>
          </ListItemButton>
        </List>
      </Drawer>

      <IconButton sx={{ marginLeft: "auto" }} onClick={() => setOpen(!open)}>
        <MenuIcon />
      </IconButton>
    </>
  );
};

export default Drawor;
