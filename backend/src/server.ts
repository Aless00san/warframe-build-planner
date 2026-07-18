import app from './app';
import { config } from './config';

const PORT = parseInt(config.PORT, 10);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
