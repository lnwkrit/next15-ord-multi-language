'use client';
import { useTranslations } from 'next-intl';
import { Button, Card, Typography, Link as MuiLink } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

export default function Index() {
  const t = useTranslations('Index');
  const router = useRouter();
  const locale = useLocale();

  const switchLanguage = () => {
    if (locale === 'en') {
      router.push('/es');
    } else {
      router.push('/en');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
      }}
    >
      <Card sx={{ padding: '2rem', textAlign: 'center' }}>
        <Typography variant="h1">{t('title')}</Typography>
        <Button variant="contained" onClick={switchLanguage} sx={{ marginTop: '1rem' }}>
          {locale === 'en' ? 'Switch to Spanish' : 'Switch to English'}
        </Button>
        <Typography sx={{ marginTop: '1rem' }}>
          <MuiLink href="https://mui.com/material-ui/getting-started/" target="_blank" rel="noopener">
            Go to MUI documentation
          </MuiLink>
        </Typography>
      </Card>
    </div>
  );
}
