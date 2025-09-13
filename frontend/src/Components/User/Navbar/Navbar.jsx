import { React, useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Button,
  useTheme,
  useMediaQuery,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import Drawor from "./Drawor";
import { Link, NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../slices/Loginslice";
import logo from "../assets/logo.png";

export const navItems = [
  { id: 0, name: "Home", link: "/" },
  { id: 1, name: "Contact", link: "/contact" },
  { id: 2, name: "About", link: "/about" },
  { id: 4, name: "Doctors", link: "/doctor" },
  { id: 3, name: "Services", link: "/services" },
  { id: 5, name: "Ambulance", link: "/ambulance-booking" },
];

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const data = useSelector((state) => state.login);
  console.log(data);

  const theme = useTheme();

  const isMatch = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const item = localStorage.getItem("jwt");
  const is_admin = localStorage.getItem("is_admin");

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCloseNav = (link) => {
    navigate(link);
    handleClose();
  };

  const handlelog = () => {
    dispatch(logout());
    navigate("/");
    handleClose();
  };

  return (
    <>
      <AppBar
        sx={{
          background: "#f3f7eb",
          position: "sticky",
          top: "0px",
          width: "100%",
        }}>
        <Toolbar sx={{ justifyContent: "space-between", border: "none" }}>
          <IconButton
            size="small"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            color="primary"
            component={Link}
            to="/">
            <img
              style={{
                borderRadius: "60%",
                width: 80,
                height: 70,
              }}
              src={logo}
              alt="logo"
            />
          </IconButton>

          {isMatch ? (
            <Drawor />
          ) : (
            <>
              <List
                sx={{
                  display: "flex",
                  color: "black",
                  gap: "10px",
                }}>
                {navItems.map((item) => (
                  <ListItemButton
                    key={item.id}
                    to={item.link}
                    component={Link}
                    sx={{ alignItems: "center" }}>
                    <ListItemText primary={item.name} />
                  </ListItemButton>
                ))}
              </List>

              <Box sx={{ marginLeft: "auto" }}>
                {item && is_admin === "false" ? (
                  <>
                    <Tooltip title={localStorage.getItem("user")}>
                      <IconButton onClick={handleClick}>
                        <Avatar />
                      </IconButton>
                    </Tooltip>

                    <Menu
                      id="basic-menu"
                      anchorEl={anchorEl}
                      open={open}
                      onClose={handleClose}>
                      <MenuItem onClick={() => handleCloseNav("/appointment")}>
                        Appointment
                      </MenuItem>
                      <MenuItem onClick={() => handleCloseNav("/userprofile")}>
                        profile
                      </MenuItem>
                      <MenuItem onClick={handlelog}>Logout</MenuItem>
                    </Menu>
                  </>
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      gap: "10px",
                      alignContent: "center",
                    }}>
                    <div>
                      <Button
                        id="basic-button"
                        aria-controls={open ? "basic-menu" : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? "true" : undefined}
                        onClick={handleClick}>
                        login
                      </Button>
                      <Menu
                        id="basic-menu"
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}>
                        <MenuItem
                          as={NavLink}
                          to="/login"
                          onClick={handleClose}>
                          login as user
                        </MenuItem>
                        <MenuItem
                          as={NavLink}
                          to="/doctorlogin"
                          onClick={handleClose}>
                          login as doctor
                        </MenuItem>
                      </Menu>
                    </div>
                    <Button
                      variant="outlined"
                      color="secondary"
                      sx={{ marginLeft: "-10px" }}
                      component={Link}
                      to="/SignUp">
                      Sign Up
                    </Button>
                  </Box>
                )}
              </Box>
            </>
          )}
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Navbar;
