import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";

interface SidebarProps {
  open: boolean;
  toggleDrawer: () => void;
}

export default function Sidebar({ open, toggleDrawer }: SidebarProps) {
  return (
    <Drawer
      open={open}
      onClose={toggleDrawer}
      variant="temporary"
      sx={{
        "& .MuiDrawer-paper": {
          width: 240,
        },
      }}
    >
      <Toolbar />
      <Box sx={{ width: 240 }}>
        <List>
          {["Dashboard", "Clerk Form", "Settings"].map((text) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}