'use client';

import { useState } from 'react';
import { optimizeDessertImageQuality } from '@/ai/flows/optimize-dessert-image-quality';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function GalleryUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ isAppropriate: boolean; feedback: string } | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setResult(null);
    }
  };

  const handleAnalyzeClick = async () => {
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please select an image file to analyze.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const photoDataUri = reader.result as string;

      try {
        const analysisResult = await optimizeDessertImageQuality({ photoDataUri });
        setResult(analysisResult);
      } catch (error) {
        console.error('Error analyzing image:', error);
        toast({
          title: 'Analysis Failed',
          description: 'Something went wrong while analyzing the image. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = (error) => {
      console.error('Error reading file:', error);
      toast({
          title: 'File Read Error',
          description: 'Could not read the selected file.',
          variant: 'destructive',
        });
      setIsLoading(false);
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row">
        <Input type="file" accept="image/*" onChange={handleFileChange} className="max-w-xs" />
        <Button onClick={handleAnalyzeClick} disabled={isLoading || !file}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Analyze Image Quality'
          )}
        </Button>
      </div>

      {result && (
        <Alert variant={result.isAppropriate ? 'default' : 'destructive'} className={result.isAppropriate ? 'border-green-500' : ''}>
          {result.isAppropriate ? (
            <CheckCircle className="h-4 w-4 text-green-600" />
          ) : (
            <XCircle className="h-4 w-4" />
          )}
          <AlertTitle className={result.isAppropriate ? 'text-green-700' : ''}>
            {result.isAppropriate ? 'Image Quality Approved' : 'Image Quality Needs Improvement'}
          </AlertTitle>
          <AlertDescription>
            {result.feedback}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
