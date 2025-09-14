import { Box, Toolbar, Select, MenuItem, SelectChangeEvent } from '@mui/material';
import { useChatStore } from '../../store/ChatStore';

const ChatHeader: React.FC = () => {
  const { model, setModel } = useChatStore();

  const handleModelChange = (event: SelectChangeEvent<string>) => {
    setModel(event.target.value);
  };

  return (
    <Box 
      component="header" 
      sx={{
        position: "static",
        backgroundColor: 'transparent',
        width: '100%',
        pt: 1,
      }}
    >
      <Toolbar>
        <Box>
          <Select
            value={model}
            onChange={handleModelChange}
            variant="standard"
            disableUnderline
            sx={{ 
              fontWeight: 'medium', 
              fontSize: '1rem',
              '& .MuiSelect-select': {
                pb: 0.5,
              },
            }}
          >
            <MenuItem value="ChatGPT 4">ChatGPT 4</MenuItem>
            <MenuItem value="ChatGPT 3.5">ChatGPT 3.5</MenuItem>
            <MenuItem value="Gemini">Gemini</MenuItem>
          </Select>
        </Box>
      </Toolbar>
    </Box>
  );
};

export default ChatHeader;