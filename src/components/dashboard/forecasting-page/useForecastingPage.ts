import { useState, useEffect } from 'react';
import { useForecastingStore } from '@/store/forecastingStore';
import { Forecast } from '@/lib/forecasting-service';

export const useForecastingPage = () => {
  const {
    forecasts,
    loading,
    fetchForecasts,
    createForecast,
    updateForecast,
    deleteForecast,
    generateProjections,
    analyzeHistoricalTrend,
  } = useForecastingStore();

  const [selectedType, setSelectedType] = useState<Forecast['type']>('income');
  const [selectedPeriod, setSelectedPeriod] = useState<Forecast['period']>('monthly');
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() + 1);
    return date.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() + 13);
    return date.toISOString().split('T')[0];
  });
  const [baseAmount, setBaseAmount] = useState(0);
  const [growthRate, setGrowthRate] = useState(0);
  const [historicalAnalysis, setHistoricalAnalysis] = useState<any>(null);

  useEffect(() => {
    fetchForecasts();
  }, [fetchForecasts]);

  useEffect(() => {
    // Auto-analyze historical data when type changes
    if (selectedType === 'income' || selectedType === 'expense') {
      analyzeHistoricalTrend(selectedType).then(setHistoricalAnalysis);
    }
  }, [selectedType, analyzeHistoricalTrend]);

  const handleCreateForecast = async () => {
    const projections = await generateProjections(
      baseAmount,
      growthRate,
      startDate,
      endDate,
      selectedPeriod
    );

    await createForecast({
      userId: 'default',
      name: `${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Forecast - ${selectedPeriod}`,
      type: selectedType,
      period: selectedPeriod,
      startDate,
      endDate,
      baseAmount,
      growthRate,
      projections,
    });
  };

  return {
    forecasts,
    loading,
    selectedType,
    setSelectedType,
    selectedPeriod,
    setSelectedPeriod,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    baseAmount,
    setBaseAmount,
    growthRate,
    setGrowthRate,
    historicalAnalysis,
    handleCreateForecast,
    updateForecast,
    deleteForecast,
  };
};


