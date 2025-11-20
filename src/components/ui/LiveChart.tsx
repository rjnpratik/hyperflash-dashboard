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
  AreaSeries, 
} from 'lightweight-charts';

export const LiveChart = () => {
  // Pull data and the connect action
  const { priceHistory, connect } = useCryptoStore();
  
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Area'> | null>(null);

  // 1. AUTO-CONNECT TRIGGER
  useEffect(() => {
    connect(); // <--- THIS WAS MISSING! Starts the data stream.
  }, [connect]);

  // Memoize initial data
  const initialData = useMemo(() => {
    return priceHistory.map(data => ({
      time: (data.timestamp / 1000) as UTCTimestamp,
      value: data.price,
    }));
  }, []); // Empty dependency to only run on mount

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chartOptions = {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' }, // Changed to transparent to blend in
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
      },
      rightPriceScale: {
        borderVisible: false,
      },
    };

    const chart = createChart(chartContainerRef.current, {
      ...chartOptions,
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    chartRef.current = chart;

    const newSeries = chart.addSeries(AreaSeries, {
      topColor: 'rgba(6, 182, 212, 0.5)',
      bottomColor: 'rgba(6, 182, 212, 0.0)',
      lineColor: '#06b6d4',
      lineWidth: 2,
    });
    
    seriesRef.current = newSeries;
    newSeries.setData(initialData);
    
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
    
    // Ensure we have a series and new data
    if (series && priceHistory.length > 0) {
      const latestData = priceHistory[priceHistory.length - 1];
      
      // Check if the latest timestamp is different from the last one in the chart
      // (This prevents duplicates)
      series.update({
        time: (latestData.timestamp / 1000) as UTCTimestamp,
        value: latestData.price,
      });
    }
  }, [priceHistory]);

  return (
    <div ref={chartContainerRef} className="w-full h-full min-h-[300px]" />
  );
};