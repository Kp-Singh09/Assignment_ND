import { Box, Typography } from '@mui/material';
import SuggestionCard from './SuggestionCard';
import { useChatStore } from '../../store/ChatStore';

const ChatWelcome: React.FC = () => {
  const { getSuggestions } = useChatStore();
  const suggestions = getSuggestions();

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        py: 4,
      }}
    >
      <Box sx={{ mb: 4, width: '100%', maxWidth: 800, px: { xs: 2, sm: 3 } }}>
        <Typography
          variant="h5" 
          component="h2"
          fontWeight="normal"
          sx={{ 
            color: 'text.secondary',
            mb: 1,
          }}
        >
          Hi Laurence!
        </Typography>
        
        <Typography
          variant="h4" 
          component="h1"
          fontWeight="bold"
          color="text.primary"
        >
            What do you want to learn today?
        </Typography>
      </Box>

      <Box 
        sx={{ 
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
          gap: 2,
          justifyContent: 'center',
          maxWidth: 800,
          width: '100%',
          px: { xs: 2, sm: 3 }
        }}
      >
        {suggestions.map((suggestion) => (
          <SuggestionCard key={suggestion.id} suggestion={suggestion} />
        ))}
      </Box>
    </Box>
  );
};

export default ChatWelcome;