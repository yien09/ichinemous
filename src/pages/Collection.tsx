import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { tmdbService } from '@/services/tmdb';
import { MovieCard } from '@/components/MovieCard';
import { motion } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { NoResults } from '@/components/NoResults';

const COLLECTION_CONFIG: Record<string, { title: string; query: string; description: string }> = {
  'anime-sedih': {
    title: 'Top 10 Film Anime yang Bikin Nangis',
    query: 'anime', 
    description: 'Rekomendasi daftar film anime yang bikin nangis kejer. Siapkan tisu sebelum nonton deretan anime paling sedih ini di ichiNemous Streaming.',
  },
  'twist-ending': {
    title: 'Top 10 Film dengan Twist Ending Terbaik',
    query: 'twist', 
    description: 'Kumpulan film dengan twist ending terbaik yang tidak akan bisa Anda tebak. Nonton trailer dan baca review lengkapnya di ichiNemous Streaming.',
  }
};

export function Collection() {
  const { id } = useParams<{ id: string }>();
  const config = COLLECTION_CONFIG[id || ''] || COLLECTION_CONFIG['anime-sedih'];

  const { data: movies, isLoading } = useQuery({
    queryKey: ['collection', config.query],
    queryFn: () => tmdbService.searchMovies(config.query),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="h-8 bg-muted rounded w-64 skeleton mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="space-y-3">
                <div className="aspect-[2/3] bg-muted rounded-xl skeleton" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!movies || movies.results.length === 0) {
    return <NoResults query={config.title} />;
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <SEO 
        title={`${config.title} | ichiNemous Streaming`}
        description={config.description}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-4">
            {config.title}
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl">
            {config.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {movies.results.slice(0, 10).map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <MovieCard item={item} variant="compact" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
