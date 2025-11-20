"use client";

import React, { useEffect, useRef, useMemo } from 'react';
import { useCryptoStore } from '@/store/useStore';
import { 
  createChart, 
  ColorType, 
  IChartApi, 
  ISeriesApi, 
  UTCTimestamp,
  LineStyle,
  TickMarkType,
  AreaSeries, // Import the specific series class
} from 'lightweight-charts';

// Export the component
export const LiveChart = () => {
  // Pull all historical data from the Zustand store
  const priceHistory = useCryptoStore(state => state.priceHistory);
  
  const chartContainerRef = useRef<HTMLDivElement>(null);
  
  // Refs to hold the chart API and the series API
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Area'> | null>(null);

  // Memoize initial data
  const initialData = useMemo(() => {
    return priceHistory.map(data => ({
      time: (data.timestamp / 1000) as UTCTimestamp,
      value: data.price,
    }));
  }, [priceHistory.length]);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // --- CHART OPTIONS ---
    const chartOptions = {
      layout: {
        background: { type: ColorType.Solid, color: '#0f172a' },
        textColor: '#cbd5e1',
        fontFamily: 'Inter, sans-serif',
      },
      grid: {
        vertLines: { color: '#1e293b', style: LineStyle.Dotted },
        horzLines: { color: '#1e293b', style: LineStyle.Dotted },
      },
      timeScale: {
        visible: true,
        timeVisible: true,
        secondsVisible: true,
        borderVisible: false,
        tickMarkFormatter: (time: UTCTimestamp) => {
            const date = new Date(time * 1000);
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        },
        tickMarkType: TickMarkType.Time, 
      },
      rightPriceScale: {
        borderVisible: false,
      },
      handleScroll: {
        vertTouchDrag: true,
      },
      localization: {
        priceFormatter: (price: number) => `$${price.toFixed(2)}`,
      }
    };

    // Create Chart
    const chart = createChart(chartContainerRef.current, {
      ...chartOptions,
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    chartRef.current = chart;

    // --- KEY FIX FOR V5.0 ---
    // Use addSeries(AreaSeries, options) instead of addAreaSeries(options)
    const newSeries = chart.addSeries(AreaSeries, {
      topColor: 'rgba(6, 182, 212, 0.5)',
      bottomColor: 'rgba(6, 182, 212, 0.1)',
      lineColor: '#06b6d4',
      lineWidth: 2,
    });
    
    seriesRef.current = newSeries;
    newSeries.setData(initialData);
    
    // Resize Logic
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({ 
            width: chartContainerRef.current.clientWidth,
            height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove(); 
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, []); 
  
  
  // Real-time Update
  useEffect(() => {
    const series = seriesRef.current;
    
    if (series && priceHistory.length > 0) {
      const latestData = priceHistory[priceHistory.length - 1];
      
      const update = {
        time: (latestData.timestamp / 1000) as UTCTimestamp,
        value: latestData.price,
      };

      series.update(update);
    }
  }, [priceHistory]);

  return (
    <div ref={chartContainerRef} className="w-full h-full" />
  );
};