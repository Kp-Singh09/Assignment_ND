import React, { useState } from "react";
import {
  Box,
  IconButton,
  Button,
  Tooltip,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  InputBase,
  Paper,
  Avatar,
} from "@mui/material";
import { styled, alpha } from '@mui/material/styles';
import {
  Search as SearchIcon,
  Textsms,
  FolderOpen,
  WatchLater,
  Public,
  MoreHoriz,
  ChevronLeft,
  RocketLaunchOutlined,
  UnfoldMore,
  AccountCircle,
  SettingsSuggest,
  FavoriteRounded,
} from '@mui/icons-material';
import { useChatStore } from '../../store/ChatStore';

export const SIDEBAR_WIDTH = 280;
export const SIDEBAR_COLLAPSED_WIDTH = 80;

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: '8px',
  backgroundColor: alpha(theme.palette.common.black, 0.04),
  transition: 'background-color 0.2s ease-in-out',
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.black, 0.08),
  },
  margin: theme.spacing(1, 0, 2, 0),
  width: '100%',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.5, 1, 1.5, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    fontSize: '0.875rem',
  },
}));

const Sidebar: React.FC = () => {
  const {
    sidebarOpen,
    toggleSidebar,
    chats,
    currentChatId,
    selectChat
  } = useChatStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredChatId, setHoveredChatId] = useState<string | null>(null);

  const navItems = [
    { text: 'Home', icon: <Textsms />, onClick: () => selectChat(null), active: currentChatId === null, shortcut: '⌘H' },
    { text: 'Library', icon: <FolderOpen />, onClick: () => {}, active: false, shortcut: '⌘T' },
    { text: 'History', icon: <WatchLater />, onClick: () => {}, active: false, shortcut: '⌘G' },
    { text: 'Explore', icon: sidebarOpen ? <Public /> : <FavoriteRounded />, onClick: () => {}, active: false, shortcut: '⌘L' },
  ];

  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box
      component="aside"
      sx={{
        width: sidebarOpen ? SIDEBAR_WIDTH : SIDEBAR_COLLAPSED_WIDTH,
        flexShrink: 0,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        position: "relative",
        p: 2,
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: sidebarOpen ? "space-between" : "center",
          alignItems: "center",
          mb: 1,
        }}
      >
        {sidebarOpen && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ bgcolor: 'primary.main', borderRadius: '4px', p: '4px', display: 'flex' }}>
              <SettingsSuggest sx={{ color: 'white', fontSize: '1.25rem' }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Inteliq
            </Typography>
          </Box>
        )}
        <Tooltip title={sidebarOpen ? "Collapse" : "Expand"}>
          <IconButton onClick={toggleSidebar}>
            {sidebarOpen ? <ChevronLeft /> : <SettingsSuggest sx={{ color: 'primary.main' }} />}
          </IconButton>
        </Tooltip>
      </Box>

      {sidebarOpen && (
        <Search>
            <SearchIconWrapper>
                <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
                placeholder="Search for chats..."
                inputProps={{ 'aria-label': 'search' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </Search>
      )}

      <List sx={{ p: 0, mb: 2 }}>
        {navItems.map((item) => (
             <ListItem key={item.text} disablePadding>
                <ListItemButton
                  onClick={item.onClick}
                  sx={{
                    minHeight: 44,
                    ...(item.active && {
                      backgroundColor: 'action.hover',
                      color: 'primary.main',
                    }),
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>
                    {item.icon}
                  </ListItemIcon>
                  {sidebarOpen && (
                    <>
                      <ListItemText
                        primary={item.text}
                        primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 500 }}
                      />
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                        {item.shortcut}
                      </Typography>
                    </>
                  )}
                </ListItemButton>
            </ListItem>
        ))}
      </List>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minHeight: 0 }}>
        {sidebarOpen && (
            <Typography variant="overline" sx={{ px: 2, color: "text.secondary" }}>
                Recent Chats
            </Typography>
        )}
        <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
            <List dense>
              {filteredChats.map((chat) => (
                <ListItem 
                  key={chat.id} 
                  disablePadding
                  onMouseEnter={() => setHoveredChatId(chat.id)}
                  onMouseLeave={() => setHoveredChatId(null)}
                  secondaryAction={
                    sidebarOpen && hoveredChatId === chat.id ? (
                      <IconButton edge="end" size="small">
                        <MoreHoriz />
                      </IconButton>
                    ) : null
                  }
                >
                  <ListItemButton
                    selected={currentChatId === chat.id}
                    onClick={() => selectChat(chat.id)}
                  >
                    {!sidebarOpen && <Textsms sx={{fontSize: '1.25rem', color: 'text.secondary'}}/>}
                    {sidebarOpen &&
                      <ListItemText
                        primary={chat.title}
                        primaryTypographyProps={{ noWrap: true, sx: { fontSize: "0.875rem" } }}
                      />
                    }
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
        </Box>
        {sidebarOpen && (
          <Button size="small" sx={{ alignSelf: 'flex-start', mt: 1 }}>
            View All →
          </Button>
        )}
      </Box>

      <Box sx={{ mt: 2 }}>
        <Paper
            elevation={0}
            sx={{
                p: 1.5,
                display: 'flex',
                alignItems: 'center',
                borderRadius: '12px',
                background: 'linear-gradient(to right, #efdef1ff, #b6cfe7ff)',
                color: 'black',
                mb: 2,
                cursor: 'pointer',
                justifyContent: sidebarOpen ? 'space-between' : 'center'
            }}
        >
            {sidebarOpen && <Typography sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>Try Pro!</Typography>}
            <RocketLaunchOutlined sx={{ color: '#4f8aa5ff' }} />
        </Paper>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            p: 1,
            borderRadius: '8px',
            '&:hover': { bgcolor: 'action.hover' }
          }}
        >
          <Avatar sx={{ width: 32, height: 32 }}>
            <AccountCircle />
          </Avatar>
          {sidebarOpen && (
            <>
              <Typography sx={{ ml: 1.5, fontWeight: "medium" }}>
                Lawrence Cruz
              </Typography>
              <IconButton size="small" sx={{ ml: "auto" }}>
                <UnfoldMore />
              </IconButton>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Sidebar;