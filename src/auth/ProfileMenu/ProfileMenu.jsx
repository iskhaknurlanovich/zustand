// ProfileMenu.jsx
import React, { useState } from "react";
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  ListItemIcon,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { useAuth } from "../../store/useAuthentication";
import { useNavigate } from "react-router-dom";

export default function ProfileMenu() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
    logout(navigate);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  const handleCloseProfile = () => {
    setAnchorEl(null);
  };

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <Box onClick={handleClick} sx={{ display: "flex", alignItems: "center" }}>
        <Avatar src={user ? user.image : ""} sx={{ width: 43, height: 43 }} />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
          ml={1.5}
        >
          <Typography sx={{ color: "#fff" }} fontWeight="bold">
            {user ? user.displayName : ""}
          </Typography>
          <Typography
            sx={{ color: "#fff" }}
            variant="body2"
            color="text.secondary"
          >
            {user ? user.email : ""}
          </Typography>
        </Box>
        {open ? (
          <ExpandLessIcon sx={{ color: "#000" }} />
        ) : (
          <ExpandMoreIcon sx={{ color: "#000" }} />
        )}
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseMenu}
        PaperProps={{
          elevation: 4,
          sx: {
            mt: 1,
            minWidth: 240,
            borderRadius: 2,
            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Box px={2} py={1.5}>
          <Box display="flex" alignItems="center">
            <Avatar sx={{ width: 43, height: 43 }} src="" />
            <Box ml={1.5}>
              <Typography sx={{ color: "#000" }} fontWeight="bold">
                islamdev
              </Typography>
              <Typography
                sx={{ color: "#000" }}
                variant="body2"
                color="text.secondary"
              >
                islamdev404@gmail.com
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider />

        <MenuItem
          onClick={() => {
            handleCloseProfile();
          }}
        >
          Мой профиль
        </MenuItem>
        <Divider />

        <MenuItem onClick={handleClose} sx={{ color: "red" }}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" sx={{ color: "red" }} />
          </ListItemIcon>
          Log Out
        </MenuItem>
      </Menu>
    </Box>
  );
}
