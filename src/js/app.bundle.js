'use strict';

/* global $ */
/* Motionsplan.dk — Fase 4 slanket legacy-bundle (109 døde hooks og 54 ubrugte moduler fjernet) */

const hb = require('./heat-balance');
let heat_balance = hb.HeatBalance();
const vo2kcal = require('./vo2-kcal.js');
const temp_rise = require('./heat-temperature-rise');
const water = require('./water-intake');
const inol = require('./inol');
const lung = require('./lung');
const blood = require('./blood');
const vmax_bike = require('./vmax');
const vmax_intervals = require('./vmax-intervals');
const billat = require('./billat');
const runwalk = require('./running-walking');
const runwalkenergy = require('./running-walking-energy.js');
const pandolf = require('./running-walking-pandolf.js');
const leger = require('./running-walking-leger.js');
const pushup = require('./pushup');
const maxhr = require('./max-hr');
const cooper = require('./cooper');
const cooper_12min = require('./cooper-12min.js');
const running_weightchange = require('./running-weightloss');
const riegel = require('./riegel');
const fat = require('./fat-pct');
const rm = require('./1rm');
const bmr_equilibrium = require('./bmr-ligevaegt');
const bmi = require('./bmi');
const ponderalindex = require('./ponderal-index');
const idealweight = require('./ideal-weight');
const index23 = require('./fitness-index-23');
const running = require('./running');
const running_economy = require('./running-economy');
const fatenergypct = require('../js/fatenergypct');
const tbw = require('../js/bodywater');
const hr_intensity = require('../js/hr-intensity');
const vam = require('../js/vam');
const vvo2max_hrc = require('../js/vvo2max-hrc');
const bsa = require('../js/bsa');
const heat_convection = require('../js/heat-convection');
const heat_evaporation = require('../js/heat-evaporation');
const heat_radiation = require('../js/heat-radiation');
const heat_conduction = require('../js/heat-conduction');
const heat_biking = require('../js/heat-from-biking');
const heat_running = require('../js/heat-from-running');

require('image-map-resizer');
$(function() {
    $('map').imageMapResize();

    $('.rating input[name="rating"]').one('click', function () {
      console.log("Clicked star");
      let votes = Number($('#votes').text() * 1);
      $('#votes').text(votes + 1);
    });

    $("#target_bmi_man").change(function() {
        console.log('Ready to calculate');
        $("table#idealweight > tbody > tr").each(function(i, obj) {
          let height = $(this).find('td:first').html();
          let target_bmi = Number($("#target_bmi_man").val());

          let iw = idealweight.IdealWeight(height, "man");
          let weight = iw.getPeterson(target_bmi);

            $(this).find('td').eq(1).html(weight.toFixed(0));
        });
    });

    /* TODO - Refactor - this and the next function are completely identical. Both added for the .onchange()  */
    $("#table-1rm-reps").change(function() {
      console.log('Ready to calculate');
      let reps = Number($("#table-1rm-reps").val());
      let weight = Number($("#table-1rm-weight").val());
      let r = rm.Estimate1RM(weight, reps);

      let decimal = 1;

      $("#table-brzcki-rm1").text(r.getBrzycki(1).toFixed(decimal));
      $("#table-brzcki-rm3").text(r.getBrzycki(3).toFixed(decimal));
      $("#table-brzcki-rm5").text(r.getBrzycki(5).toFixed(decimal));
      $("#table-brzcki-rm8").text(r.getBrzycki(8).toFixed(decimal));
      $("#table-brzcki-rm10").text(r.getBrzycki(10).toFixed(decimal));

      $("#table-reynolds-upper-rm1").text(r.getReynolds(1, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm3").text(r.getReynolds(3, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm5").text(r.getReynolds(5, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm8").text(r.getReynolds(8, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm10").text(r.getReynolds(10, "upper").toFixed(decimal));

      $("#table-reynolds-lower-rm1").text(r.getReynolds(1, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm3").text(r.getReynolds(3, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm5").text(r.getReynolds(5, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm8").text(r.getReynolds(8, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm10").text(r.getReynolds(10, "lower").toFixed(decimal));

      $("#table-epley-rm1").text(r.getEpley(1).toFixed(decimal));
      $("#table-epley-rm3").text(r.getEpley(3).toFixed(decimal));
      $("#table-epley-rm5").text(r.getEpley(5).toFixed(decimal));
      $("#table-epley-rm8").text(r.getEpley(8).toFixed(decimal));
      $("#table-epley-rm10").text(r.getEpley(10).toFixed(decimal));

      $("#table-lander-rm1").text(r.getLander(1).toFixed(decimal));
      $("#table-lander-rm3").text(r.getLander(3).toFixed(decimal));
      $("#table-lander-rm5").text(r.getLander(5).toFixed(decimal));
      $("#table-lander-rm8").text(r.getLander(8).toFixed(decimal));
      $("#table-lander-rm10").text(r.getLander(10).toFixed(decimal));

      $("#table-lombardi-rm1").text(r.getLombardi(1).toFixed(decimal));
      $("#table-lombardi-rm3").text(r.getLombardi(3).toFixed(decimal));
      $("#table-lombardi-rm5").text(r.getLombardi(5).toFixed(decimal));
      $("#table-lombardi-rm8").text(r.getLombardi(8).toFixed(decimal));
      $("#table-lombardi-rm10").text(r.getLombardi(10).toFixed(decimal));

      $("#table-mayhew-rm1").text(r.getMayhew(1).toFixed(decimal));
      $("#table-mayhew-rm3").text(r.getMayhew(3).toFixed(decimal));
      $("#table-mayhew-rm5").text(r.getMayhew(5).toFixed(decimal));
      $("#table-mayhew-rm8").text(r.getMayhew(8).toFixed(decimal));
      $("#table-mayhew-rm10").text(r.getMayhew(10).toFixed(decimal));

      $("#table-oconnor-rm1").text(r.getOconnor(1).toFixed(decimal));
      $("#table-oconnor-rm3").text(r.getOconnor(3).toFixed(decimal));
      $("#table-oconnor-rm5").text(r.getOconnor(5).toFixed(decimal));
      $("#table-oconnor-rm8").text(r.getOconnor(8).toFixed(decimal));
      $("#table-oconnor-rm10").text(r.getOconnor(10).toFixed(decimal));

      $("#table-wathan-rm1").text(r.getWathan(1).toFixed(decimal));
      $("#table-wathan-rm3").text(r.getWathan(3).toFixed(decimal));
      $("#table-wathan-rm5").text(r.getWathan(5).toFixed(decimal));
      $("#table-wathan-rm8").text(r.getWathan(8).toFixed(decimal));
      $("#table-wathan-rm10").text(r.getWathan(10).toFixed(decimal));

      $("#table-wendler-rm1").text(r.getWendler(1).toFixed(decimal));
      $("#table-wendler-rm3").text(r.getWendler(3).toFixed(decimal));
      $("#table-wendler-rm5").text(r.getWendler(5).toFixed(decimal));
      $("#table-wendler-rm8").text(r.getWendler(8).toFixed(decimal));
      $("#table-wendler-rm10").text(r.getWendler(10).toFixed(decimal));

      $("#table-avg-rm1").text(r.getAverage(1).toFixed(decimal));
      $("#table-avg-rm3").text(r.getAverage(3).toFixed(decimal));
      $("#table-avg-rm5").text(r.getAverage(5).toFixed(decimal));
      $("#table-avg-rm8").text(r.getAverage(8).toFixed(decimal));
      $("#table-avg-rm10").text(r.getAverage(10).toFixed(decimal));
    });

    $("#table-1rm-weight").change(function() {
      console.log('Ready to calculate');
      let reps = Number($("#table-1rm-reps").val());
      let weight = Number($("#table-1rm-weight").val());
      let r = rm.Estimate1RM(weight, reps);

      let decimal = 1;

      $("#table-brzcki-rm1").text(r.getBrzycki(1).toFixed(decimal));
      $("#table-brzcki-rm3").text(r.getBrzycki(3).toFixed(decimal));
      $("#table-brzcki-rm5").text(r.getBrzycki(5).toFixed(decimal));
      $("#table-brzcki-rm8").text(r.getBrzycki(8).toFixed(decimal));
      $("#table-brzcki-rm10").text(r.getBrzycki(10).toFixed(decimal));

      $("#table-reynolds-upper-rm1").text(r.getReynolds(1, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm3").text(r.getReynolds(3, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm5").text(r.getReynolds(5, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm8").text(r.getReynolds(8, "upper").toFixed(decimal));
      $("#table-reynolds-upper-rm10").text(r.getReynolds(10, "upper").toFixed(decimal));

      $("#table-reynolds-lower-rm1").text(r.getReynolds(1, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm3").text(r.getReynolds(3, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm5").text(r.getReynolds(5, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm8").text(r.getReynolds(8, "lower").toFixed(decimal));
      $("#table-reynolds-lower-rm10").text(r.getReynolds(10, "lower").toFixed(decimal));

      $("#table-epley-rm1").text(r.getEpley(1).toFixed(decimal));
      $("#table-epley-rm3").text(r.getEpley(3).toFixed(decimal));
      $("#table-epley-rm5").text(r.getEpley(5).toFixed(decimal));
      $("#table-epley-rm8").text(r.getEpley(8).toFixed(decimal));
      $("#table-epley-rm10").text(r.getEpley(10).toFixed(decimal));

      $("#table-lander-rm1").text(r.getLander(1).toFixed(decimal));
      $("#table-lander-rm3").text(r.getLander(3).toFixed(decimal));
      $("#table-lander-rm5").text(r.getLander(5).toFixed(decimal));
      $("#table-lander-rm8").text(r.getLander(8).toFixed(decimal));
      $("#table-lander-rm10").text(r.getLander(10).toFixed(decimal));

      $("#table-lombardi-rm1").text(r.getLombardi(1).toFixed(decimal));
      $("#table-lombardi-rm3").text(r.getLombardi(3).toFixed(decimal));
      $("#table-lombardi-rm5").text(r.getLombardi(5).toFixed(decimal));
      $("#table-lombardi-rm8").text(r.getLombardi(8).toFixed(decimal));
      $("#table-lombardi-rm10").text(r.getLombardi(10).toFixed(decimal));

      $("#table-mayhew-rm1").text(r.getMayhew(1).toFixed(decimal));
      $("#table-mayhew-rm3").text(r.getMayhew(3).toFixed(decimal));
      $("#table-mayhew-rm5").text(r.getMayhew(5).toFixed(decimal));
      $("#table-mayhew-rm8").text(r.getMayhew(8).toFixed(decimal));
      $("#table-mayhew-rm10").text(r.getMayhew(10).toFixed(decimal));

      $("#table-oconnor-rm1").text(r.getOconnor(1).toFixed(decimal));
      $("#table-oconnor-rm3").text(r.getOconnor(3).toFixed(decimal));
      $("#table-oconnor-rm5").text(r.getOconnor(5).toFixed(decimal));
      $("#table-oconnor-rm8").text(r.getOconnor(8).toFixed(decimal));
      $("#table-oconnor-rm10").text(r.getOconnor(10).toFixed(decimal));

      $("#table-wathan-rm1").text(r.getWathan(1).toFixed(decimal));
      $("#table-wathan-rm3").text(r.getWathan(3).toFixed(decimal));
      $("#table-wathan-rm5").text(r.getWathan(5).toFixed(decimal));
      $("#table-wathan-rm8").text(r.getWathan(8).toFixed(decimal));
      $("#table-wathan-rm10").text(r.getWathan(10).toFixed(decimal));

      $("#table-wendler-rm1").text(r.getWendler(1).toFixed(decimal));
      $("#table-wendler-rm3").text(r.getWendler(3).toFixed(decimal));
      $("#table-wendler-rm5").text(r.getWendler(5).toFixed(decimal));
      $("#table-wendler-rm8").text(r.getWendler(8).toFixed(decimal));
      $("#table-wendler-rm10").text(r.getWendler(10).toFixed(decimal));

      $("#table-avg-rm1").text(r.getAverage(1).toFixed(decimal));
      $("#table-avg-rm3").text(r.getAverage(3).toFixed(decimal));
      $("#table-avg-rm5").text(r.getAverage(5).toFixed(decimal));
      $("#table-avg-rm8").text(r.getAverage(8).toFixed(decimal));
      $("#table-avg-rm10").text(r.getAverage(10).toFixed(decimal));
    });

    $("#table_maxhr_age").change(function() {
      console.log('Ready to calculate');
      let age = Number($("#table_maxhr_age").val());

      let tanaka = maxhr.EstimateMaxHr(age, 'tanaka');
      $("#maxhr_tanaka").text(tanaka.getMaxHr().toFixed(0));

      let fox = maxhr.EstimateMaxHr(age, 'fox');
      $("#maxhr_fox").text(fox.getMaxHr().toFixed(0));

      let gellish_linear = maxhr.EstimateMaxHr(age, 'gellish_linear');
      $("#maxhr_gellish_linear").text(gellish_linear.getMaxHr().toFixed(0));

      let gellish = maxhr.EstimateMaxHr(age, 'gellish');
      $("#maxhr_gellish").text(gellish.getMaxHr().toFixed(0));

      let nes = maxhr.EstimateMaxHr(age, 'nes');
      $("#maxhr_nes").text(nes.getMaxHr().toFixed(0));

      let arena = maxhr.EstimateMaxHr(age, 'arena');
      $("#maxhr_arena").text(arena.getMaxHr().toFixed(0));

      let aastrand = maxhr.EstimateMaxHr(age, 'aastrand');
      $("#maxhr_aastrand").text(aastrand.getMaxHr().toFixed(0));

      let inbar = maxhr.EstimateMaxHr(age, 'inbar');
      $("#maxhr_inbar").text(inbar.getMaxHr().toFixed(0));

      let londeree_moeschberger = maxhr.EstimateMaxHr(age, 'londeree_moeschberger');
      $("#maxhr_londeree_moeschberger").text(londeree_moeschberger.getMaxHr().toFixed(0));
      $("#maxhr_average").text(londeree_moeschberger.getAverage().toFixed(0));

    });

    $("#maxhr_age_men_women").change(function() {
      console.log('Ready to calculate');
      let age = Number($("#maxhr_age_men_women").val());

      let fairbarn_female = maxhr.EstimateMaxHr(age, 'fairbarn_female');
      $("#maxhr_fairbarn_female").text(fairbarn_female.getMaxHr().toFixed(0));

      let fairbarn_male = maxhr.EstimateMaxHr(age, 'fairbarn_male');
      $("#maxhr_fairbarn_male").text(fairbarn_male.getMaxHr().toFixed(0));

      let whyte_female = maxhr.EstimateMaxHr(age, 'whyte_female');
      $("#maxhr_whyte_female").text(whyte_female.getMaxHr().toFixed(0));

      let whyte_male = maxhr.EstimateMaxHr(age, 'whyte_male');
      $("#maxhr_whyte_male").text(whyte_male.getMaxHr().toFixed(0));
    });

    $("#target_bmi_woman").change(function() {
        console.log('Ready to calculate');
        $("table#idealweight > tbody > tr").each(function(i, obj) {
            let height = $(this).find('td:first').html();
            let target_bmi = Number($("#target_bmi_woman").val());

            let iw = idealweight.IdealWeight(height, "woman");
            let weight = iw.getPeterson(target_bmi);

            $(this).find('td').eq(2).html(weight.toFixed(0));
        });
    });

    $("#smolov_jr").submit(function(e) {
      console.log("Calculate 1RM");
      e.preventDefault();
    });

    $("#smolov_jr").change(function() {
      console.log('Ready to calculate Smolov Jr');
      let rm = Number($("#one_rep_max").val());

      $("table#smolov_jr_week_1 > tbody > tr").each(function(i, obj) {
          let intensity_text = $(this).find('td').eq(1).html();
          let intensity = intensity_text.replace(/[^0-9]/g,'');
          let weight = rm * intensity / 100;
          console.log(rm + ' ' + intensity + ' ' + weight);
          $(this).find('td').eq(4).html(weight.toFixed(2));
      });
      $("table#smolov_jr_week_2 > tbody > tr").each(function(i, obj) {
        let increment_1 = Number($("#increment_1").val());
        let intensity_text = $(this).find('td').eq(1).html();
        let intensity = intensity_text.replace(/[^0-9]/g,'');
        let weight = rm * intensity / 100 + increment_1;
        console.log(rm + ' ' + intensity + ' ' + weight);
        $(this).find('td').eq(2).html('+'+increment_1.toFixed(1)+' kg');
        $(this).find('td').eq(5).html(weight.toFixed(2));
      });
      $("table#smolov_jr_week_3 > tbody > tr").each(function(i, obj) {
        let increment_1 = Number($("#increment_1").val());
        let increment_2 = Number($("#increment_2").val());
        let intensity_text = $(this).find('td').eq(1).html();
        let intensity = intensity_text.replace(/[^0-9]/g,'');
        let weight = rm * (intensity / 100) + increment_1 + increment_2;
        console.log(rm + ' ' + intensity + ' ' + weight);
        $(this).find('td').eq(2).html('+' +increment_2.toFixed(1)+' kg');
        $(this).find('td').eq(5).html(weight.toFixed(2));
      });
    });

    $("#step_man").change(function() {
        console.log('Ready to calculate');
        $("table#steps > tbody > tr").each(function(i, obj) {
          let km = $(this).find('td:first').html();
          let steps = km * 1000 / ($("#step_man").val() / 100);
            $(this).find('td').eq(1).html(steps.toFixed(0));
        });
    });

    $("#step_woman").change(function() {
        console.log('Ready to calculate');
        $("table#steps > tbody > tr").each(function(i, obj) {
          let km = $(this).find('td:first').html();
          let steps = km * 1000 / ($("#step_woman").val() / 100);
            $(this).find('td').eq(2).html(steps.toFixed(0));
        });
    });

    $("#step_length_man").change(function() {
        console.log('Ready to calculate');
        $("table#steps_to_km > tbody > tr").each(function(i, obj) {
          let steps = $(this).find('td:first').html();
          let km = steps * ($("#step_length_man").val()) / 1000 / 100;
            $(this).find('td').eq(1).html(km.toFixed(2));
        });
    });

    $("#step_length_woman").change(function() {
        console.log('Ready to calculate');
        $("table#steps_to_km > tbody > tr").each(function(i, obj) {
          let steps = $(this).find('td:first').html();
          let km = steps * ($("#step_length_woman").val()) / 1000 / 100;
            $(this).find('td').eq(2).html(km.toFixed(2));
        });
    });

    $("#calculator_running_walking").ready(function() {
        $(".walk-met").hide();
        $(".run-met").hide();
        $(".met-explanation").hide();
    });

    $("#calculator_running_walking").change(function() {
        if ($("#formula-energy-running").val() == 'met') {
            $(".run-met").show();
            $(".met-explanation").show();
            $(".run-ascm").hide();
        } else {
            $(".run-met").hide();
            $(".run-ascm").show();
        }
        if ($("#formula-energy-walking").val() == 'met') {
            $(".walk-met").show();
            $(".met-explanation").show();
            $(".walk-ascm").hide();
        } else {
            $(".walk-met").hide();
            $(".walk-ascm").show();
        }
    });

    $("#calculator_ftp_cp").submit(function(e) {
        console.log("Calculate FTP CP");
        e.preventDefault();

      let cp = Number($("#zone_cp").val());
      let adjust = Number($("#zone_adjust").val());
      let ftp = cp * adjust / 100;

        $("#ftp_value").text(ftp.toFixed(0));

        $("#ftp_recovery").val('<' + (ftp * 0.56).toFixed(0));
        $("#ftp_endurance").val((ftp * 0.56).toFixed(0) + '-' + (ftp * 0.76).toFixed(0));
        $("#ftp_tempo").val((ftp * 0.76).toFixed(0) + '-' + (ftp * 0.91).toFixed(0));
        $("#ftp_ftp").val((ftp * 0.91).toFixed(0) + '-' +(ftp * 1.06).toFixed(0));
        $("#ftp_vo2").val((ftp * 1.06).toFixed(0) + '-' + (ftp * 1.21).toFixed(0));
        $("#ftp_anaerob").val((ftp * 1.21).toFixed(0) + '-' + (ftp * 1.50).toFixed(0));
    });

    $("#calculator_ftpa").submit(function(e) {
        console.log("Calculate FTPa");
        e.preventDefault();

        let ftp = Number($("#ftpa").val());

        $("#ftpa_value").text(ftp);

        $("#ftpa_recovery").val('<' + (ftp * 1.29).toFixed(0));
        $("#ftpa_endurance").val((ftp * 1.14).toFixed(0) + '-' + (ftp * 1.29).toFixed(0));
        $("#ftpa_tempo").val((ftp * 1.06).toFixed(0) + '-' + (ftp * 1.14).toFixed(0));
        $("#ftpa_ftp").val((ftp * 1.01).toFixed(0) + '-' +(ftp * 1.05).toFixed(0));
        $("#ftpa_vo2").val((ftp * 0.97).toFixed(0) + '-' + (ftp * 1.01).toFixed(0));
        $("#ftpa_anaerob").val((ftp * 0.90).toFixed(0) + '-' + (ftp * 0.97).toFixed(0));
    });

    $("#calculator_koffein").submit(function(e) {
        console.log("Calculate Koffein");
        e.preventDefault();

        let weight = $("#body_weight").val();
        let koffein_intake_kg = $("#koffein_intake_kg").val();
        let recommended_koffein_intake = koffein_intake_kg * weight;
        // let equals_to =  recommended_daily_protein_intake / food_protein * 100;
        $("#koffein_intake").val(recommended_koffein_intake);
        //$("#equals_to").val(equals_to.toFixed());
        //$("#food").text(food);
    });

    $('#calculator_bsa').submit(function(e){
      console.log("Calculate BSA");
      e.preventDefault();

      let formula = $("[name='bsa-formula']").val();
      // let gender = $("[name='gender']").val();
      let weight = Number($("[name='bsa_weight']").val());
      let height = Number($("[name='bsa_height']").val());

      let b = bsa.BSA(weight, height, formula);

      $("[name='bsa']").val(b.getBSA().toFixed(4));
    
      if ($("#heat_management_bsa")) {
        $("#heat_management_bsa").text(b.getBSA().toFixed(4));
      }

      if ($("[name='convection_bsa']")) {
        $("[name='convection_bsa']").val(b.getBSA().toFixed(4));
      }
      if ($("[name='radiation_bsa']")) {
        $("[name='radiation_bsa']").val(b.getBSA().toFixed(4));
      }

      if ($("[name='heat_temperature_rise_weight']")) {
        $("[name='heat_temperature_rise_weight']").val(weight);
      }
    
    });

    $('#calculator_heat_production_running').submit(function(e){
      console.log("Calculate running");
      e.preventDefault();

      let weight = Number($("[name='weight']").val());
      let min = Number($("[name='minkm_min']").val());
      let sec = Number($("[name='minkm_sec']").val());
      let efficiency = Number($("[name='efficiency']").val());

      let b = heat_running.HeatFromRunning(weight, min, sec, efficiency);

      $("[name='heat_production_watts_running']").val(b.getHeat().toFixed(0));

      if ($("[name='velocity_kmt']")) {
        let r = running.Running();
        $("[name='velocity_kmt']").val(r.convertMinPerKmToKmt(min, sec).toFixed(2));
      }

      if ($("[name='heat_temperature_rise_weight']")) {
        $("[name='heat_temperature_rise_weight']").val(weight);
      }

      if ($("#heat_management_run_power_output")) {
        $("#heat_management_run_power_output").text(b.getHeat().toFixed(0));
      }

      if ($("[name='bsa_weight']")) {
        $("[name='bsa_weight']").val(weight);
      }

      heat_balance.setTotal(b.getHeat());
    });

    $('#calculator_heat_production_biking').submit(function(e){
      console.log("Calculate heat production biking");
      e.preventDefault();

      let power_output = Number($("[name='power_output']").val());
      let efficiency = Number($("[name='efficiency']").val());

      let b = heat_biking.HeatFromBiking(power_output, efficiency);

      $("[name='heat_production_watts_biking']").val(b.getHeat().toFixed(0));
      
      // Filling in text fields
      if ($("#heat_bike_watt")) {
        $("#heat_bike_watt").text(b.getHeat().toFixed(0));
      }
      if ($("#heat_bike_power_output")) {
        $("#heat_bike_power_output").text(power_output);
      }
      if ($("#heat_bike_efficiency")) {
        $("#heat_bike_efficiency").text(efficiency);
      }
      console.log(b.getHeat() + "W set to heat total in balance");
      heat_balance.setTotal(b.getHeat());

    });

    $('#calculator_convection').submit(function(e){
      console.log("Calculate convection");
      e.preventDefault();

      let bsa = Number($("[name='convection_bsa']").val());
      let air_temperature = Number($("[name='air_temperature']").val());
      let skin_temperature = Number($("[name='skin_temperature']").val());
      let velocity = Number($("[name='velocity_kmt']").val());

      let b = heat_convection.HeatLossFromConvection(bsa, air_temperature, skin_temperature, velocity);

      $("[name='heatloss_convection']").val(b.getHeatLoss().toFixed());

      if ($("#radiation_skin_temperature")) {
        $("#radiation_skin_temperature").val(skin_temperature);
      }

      if ($("#radiation_air_temperature")) {
        $("#radiation_air_temperature").val(air_temperature);
      }

      if ($("#heat_management_convection")) {
        $("#heat_management_convection").text(b.getHeatLoss().toFixed(0));
      }

      heat_balance.setConvection(b.getHeatLoss());

      if ($("#heat_management_subtotal_1")) {
        $("#heat_management_subtotal_1").text(heat_balance.getBalance().toFixed(0));
      }
    });

    $('#calculator_radiation').submit(function(e){
      console.log("Calculate radiation");
      e.preventDefault();

      let formula = $("[name='radiation_formula']").val();
      let bsa = Number($("[name='radiation_bsa']").val());
      let skin_temperature = Number($("[name='radiation_skin_temperature']").val());
      let air_temperature = Number($("[name='radiation_air_temperature']").val());
      let emmisivity = Number($("[name='radiation_emmisivity']").val());

      let b = heat_radiation.HeatLossFromRadiation(bsa, skin_temperature, air_temperature, formula, emmisivity);

      $("[name='heatloss_radiation']").val(b.getHeatLoss().toFixed(0));

      if ($("#heat_management_radiation")) {
        $("#heat_management_radiation").text(b.getHeatLoss().toFixed(0));
      }

      heat_balance.setRadiation(b.getHeatLoss());

      if ($("#heat_management_subtotal_2")) {
        $("#heat_management_subtotal_2").text(heat_balance.getBalance().toFixed(0));
      }

    });

    $('#calculator_evaporation').submit(function(e){
      console.log("Calculate evaporation");
      e.preventDefault();

      let sweat_rate = Number($("[name='sweat_rate']").val());
      let humidity = Number($("[name='humidity']").val());

      let b = heat_evaporation.HeatLossFromEvaporation(sweat_rate, humidity);

      $("[name='heatloss_evaporation']").val(b.getHeatLoss().toFixed(0));

      if ($("#heat_management_evaporation")) {
        $("#heat_management_evaporation").text(b.getHeatLoss().toFixed(0));
      }

      heat_balance.setEvaporation(b.getHeatLoss());

      if ($("#heat_management_subtotal_3")) {
        $("#heat_management_subtotal_3").text(heat_balance.getBalance().toFixed(0));
      }

      if (heat_balance.getBalance() > 100) {
        $("#heat_management_message").toggleClass("notice--danger");
        $("#heat_management_message").text("Vær opmærksom! Dit varmeregnskab er positivt. Det betyder, at din kernetemperatur over tid formentlig vil stige. Tænk på, hvordan du kan holde den stabil, så den ikke stiger for meget.");
      } else if (heat_balance.getBalance() > 50) {
        $("#heat_management_message").toggleClass("notice--warning");
        $("#heat_management_message").text("Du har et moderat varmeoverskud. Du skal være opmærksom på, at din kropstemperatur ikke stiger for meget.");
      } else if (heat_balance.getBalance() > -25) {
        $("#heat_management_message").toggleClass("notice--success");
        $("#heat_management_message").text("Tillykke! Dit varmeregnskab ser fornuftigt ud. Det betyder, at du har en god mulighed for at fastholde din kernetemperatur.");
      } else {
        $("#heat_management_message").toggleClass("notice--warning");
        $("#heat_management_message").text("Vær opmærksom! Dit varmeregnskab er negativt. Du skal være opmærksom på, at du ikke undervejs bliver for kold til at præstere optimalt.");
      }

      if ($("#heat_temperature_rise_excess_watt")) {
        $("#heat_temperature_rise_excess_watt").val(heat_balance.getBalance().toFixed(0));
      }

    });

    $('#calculator_conduction').submit(function(e){
      console.log("Calculate conduction");
      e.preventDefault();

      let bsa = Number($("[name='conduction_bsa']").val());
      let skin_temperature = Number($("[name='conduction_skin_temperature']").val());
      let air_temperature = Number($("[name='conduction_air_temperature']").val());
      let d = Number($("[name='conduction_d']").val());

      let b = heat_conduction.HeatLossFromConduction(bsa, skin_temperature, air_temperature, d);

      $("[name='heatloss_conduction']").val(b.getHeatLoss().toFixed(0));

    });

    $('#calculator_temperature_rise').submit(function(e){
      console.log("Calculate evaporation");
      e.preventDefault();

      let excess_heat = Number($("[name='heat_temperature_rise_excess_watt']").val());
      let weight = Number($("[name='heat_temperature_rise_weight']").val());
      let c = Number($("[name='heat_temperature_rise_c']").val());
      let hours = Number($("[name='heat_temperature_rise_hours']").val());
      let min = Number($("[name='heat_temperature_rise_min']").val());
      let secs = Number($("[name='heat_temperature_rise_sek']").val());

      let seconds = hours * 60 * 60 + min * 60 + secs;

      let b = temp_rise.TemperatureRise();

      let delta_temperature = b.getDeltaTemperature(excess_heat, seconds, weight, c);

      $("[name='heat_temperature_rise_result']").val(delta_temperature.toFixed(2));

      let message = "";
      let css_class = "";

      if (delta_temperature > 4) {
        message = "Du har beregnet en temperaturstigning, der er over 4°C. Det er helt usandsynligt, at kroppen kan håndtere det, så du kan ikke gennemføre din planlagte aktivitet uden meget ekstra nedkøling eller ved at sætte intensiteten langt ned.";
        css_class = "notice--danger";
      } else if (delta_temperature > 2) {
        message = "Du har beregnet en temperaturstigning, der er over 2°C. Det kan være en rigtig god ide at tænke på, hvordan du kan sikre dig ekstra nedkøling under aktiviteten.";
        css_class = "notice--warning";
      } else if (delta_temperature >= 0) {
        message = "Du har beregnet en moderat temperaturstigning til din aktivitet. Du har lavet en god plan for din aktivitet.";
        css_class = "notice--success";
      } else {
        message = "Du har beregnet en negativ temperaturstigning. Hvordan kan du sikre dig, at du holder varmen, så du ikke bliver for afkølet af aktiviteten?";
        css_class = "notice--warning";
      }

      if ($("#heat_temperature_rise_message")) {
        $("#heat_temperature_rise_message").toggleClass(css_class);
        $("#heat_temperature_rise_message").text(message);
      }


    });

    $("#calculator_kreatin").submit(function(e) {
      console.log("Calculate Kreatin");
      e.preventDefault();

      let weight = $("#body_weight").val();
      let kreatin_intake_kg = $("#kreatin_intake_kg").val();
      let recommended_kreatin_intake = kreatin_intake_kg * weight;
      $("#kreatin_intake").val(recommended_kreatin_intake);
    });

    $("#calculator_vam").submit(function(e) {
      console.log("Calculate VAM");
      e.preventDefault();

      let distance_climbed = Number($("[name='distance_climbed']").val());
      let gradient = Number($("[name='gradient']").val());
      let minutes = Number($("[name='tid_min']").val());
      let seconds = Number($("[name='tid_sek']").val());

      let o_vam = vam.VAM(distance_climbed, minutes, seconds);

      $("#vam").val(o_vam.getVAM().toFixed(0));
      $("#gradient_factor").val(o_vam.getGradientFactor(gradient).toFixed(2));
      $("#relative_power").val(o_vam.getRelativePower(gradient).toFixed(2));
    });

    $("#calculator_olher_vvo2max").submit(function(e) {
      console.log("Calculate Olher");
      e.preventDefault();

      let minutes = Number($("[name='tid_min']").val());
      let seconds = Number($("[name='tid_sek']").val());
      let hr_submax = Number($("[name='hr_submax']").val());
      let hr_max = Number($("[name='hr_max']").val());
      let distance = Number($("[name='distance']").val());

      let o_vam = vvo2max_hrc.VVO2maxHRC(hr_submax,distance, minutes, seconds);
      $("#hrc").val(o_vam.getHRC().toFixed(2));

      $("#speed_meter_min").val(o_vam.getVVO2maxPrMin(hr_max).toFixed(0));

      let converter = running.Running();
      
      $("#speed_kmt").val(converter.convertMetersPrMinuteToKmHour(o_vam.getVVO2maxPrMin(hr_max)).toFixed(0));
      $("#speed_min_km").val(converter.convertKmtToMinPerKm(converter.convertMetersPrMinuteToKmHour(o_vam.getVVO2maxPrMin(hr_max))));
      $("#sec_400").val((400 / (o_vam.getVVO2maxPrMin(hr_max) / 60).toFixed(0)));

    });

    $("#calculator_kroppens_rumfang").submit(function(e) {
      console.log("Calculate Kroppens Rumfang");
      e.preventDefault();

      let weight = Number($("[name='weight']").val());
      let density = Number($("[name='density']").val());

      $("[name='kroppens_rumfang']").val((weight / density).toFixed(5));
    });

    $("#calculator_maffetone").submit(function(e) {
        console.log("Calculate Maffetone");
        e.preventDefault();

      let age = Number($("[name='age']").val());
      let category = Number($("[name='category']:checked").val());

        $("[name='mahr']").val((180 - age + category).toFixed(0));
    });

    // Mortality calculation
    $("#calculator_cooper_mortality").submit(function(e) {
        console.log("Calculate Cooper");
        e.preventDefault();

      let age = Number($("#age").val());
      let hr_rest = Number($("#hrrest").val());
      let bloodpressure = $("#bloodpressure").val();
      let diabetes = $("#diabetes").val();
      let smoker = $("#smoker").val();
      let bmi = Number($("#bmi").val());
      let fitnesslevel = Number($("#kondital").val());

        // age, heart rate, blood pressure, diabetes, smoker, bmi, fitness
      let c = cooper.CooperClinicMortalityRiskIndex(age, hr_rest, bloodpressure, diabetes, smoker, bmi, fitnesslevel);

        $("#risk_points").val(c.getRiskPoint());
        $("#absolute_risk").val(c.getAbsoluteRisk());
        $("#relative_risk").val(c.getRelativeRisk());
    });

    $("#calculator_wave_ladder").submit(function(e) {
        console.log("Calculate Wave Ladder");
        e.preventDefault();

      let rm = Number($("[name='wave_ladder_1rm']").val());
      let intensity = Number($("[name='wave_ladder_intensity']").val());
      let wave_2_plus = Number($("[name='wave_ladder_2_plus']").val());
      let wave_3_plus = Number($("[name='wave_ladder_3_plus']").val());

      let weight = rm * intensity / 100;
        $("#wave_ladder_1_1").val(weight);
        $("#wave_ladder_1_2").val(weight);
        $("#wave_ladder_1_3").val(weight);
        $("#wave_ladder_2_1").val(weight + wave_2_plus);
        $("#wave_ladder_2_2").val(weight + wave_2_plus);
        $("#wave_ladder_2_3").val(weight + wave_2_plus);
        $("#wave_ladder_3_1").val(weight + wave_2_plus + wave_3_plus);
        $("#wave_ladder_3_2").val(weight + wave_2_plus + wave_3_plus);
        $("#wave_ladder_3_3").val(weight + wave_2_plus + wave_3_plus);
    });

    $("#calculator_wave_traditional").submit(function(e) {
        console.log("Calculate Wave Traditional");
        e.preventDefault();

      let rm = Number($("[name='wave_traditional_1rm']").val());
      let intensity_1 = Number($("[name='wave_traditional_intensity_1']").val());
      let intensity_2 = Number($("[name='wave_traditional_intensity_2']").val());
      let intensity_3 = Number($("[name='wave_traditional_intensity_3']").val());
      let wave_2_plus = Number($("[name='wave_traditional_2_plus']").val());
      let wave_3_plus = Number($("[name='wave_traditional_3_plus']").val());

      let weight_1 = rm * intensity_1 / 100;
      let weight_2 = rm * intensity_2 / 100;
      let weight_3 = rm * intensity_3 / 100;
        $("#wave_traditional_1_1").val(weight_1);
        $("#wave_traditional_1_2").val(weight_2);
        $("#wave_traditional_1_3").val(weight_3);
        $("#wave_traditional_2_1").val(weight_1 + wave_2_plus);
        $("#wave_traditional_2_2").val(weight_2 + wave_2_plus);
        $("#wave_traditional_2_3").val(weight_3 + wave_2_plus);
        $("#wave_traditional_3_1").val(weight_1 + wave_2_plus + wave_3_plus);
        $("#wave_traditional_3_2").val(weight_2 + wave_2_plus + wave_3_plus);
        $("#wave_traditional_3_3").val(weight_3 + wave_2_plus + wave_3_plus);
    });

    $("#calculator_step_to_km").submit(function(e) {
        console.log("Steps to km");
        e.preventDefault();

      let steps = Number($("[name='steps']").val());
      let step_length = Number($("[name='step_to_km_step_length']").val());

      let km = steps * step_length / 100000;
        $("#step_to_km_km").val(km);
    });

    // Udregn Billat
    $("#calculator_billat").submit(function(e) {
        console.log("Billat");
        e.preventDefault();

        let distance = Number($("[name='distance']").val());

        let iw = billat.Billat(distance);
        $("#speed").val(iw.getVelocity().toFixed(2));
        $("#d30").val(iw.getDistance30());
        $("#r30").val(iw.getRecovery30());
        $("#d60").val(iw.getDistance60());
        $("#r60").val(iw.getRecovery60());
        $("#session").val(iw.getDistance3min());
        $("#mins").val(iw.getMinutes3min());
        $("#secs").val(iw.getSeconds3min());
        $("#secs400").val(iw.getTimePr400Meter3min());
    });

    // Udregn ideal weight
    $("#calculator_running_walking").submit(function(e) {
        console.log("Running Walking Energy Expenditure");
        e.preventDefault();

      let weight = Number($("[name='weight']").val());

        console.log($("#formula-energy-walking").val());
        console.log($("#formula-energy-running").val());

      let walk;
      let run;
      let running;
      let walking;

        if ($("#formula-energy-walking").val() == 'met') {
            walking = Number($("[name='walking']").val());
            walk = runwalk.RunningWalking("walking", walking, weight);
        } else if ($("#formula-energy-walking").val() == 'pandolf') {
            walking = Number($("[name='walk_velocity']").val());
            walk = pandolf.RunningWalkingEnergyExpenditurePandolf(weight, walking);
        } else {
            walking = Number($("[name='walk_velocity']").val());
            walk = runwalkenergy.RunningWalkingEnergyExpenditure("walking", weight, walking);
        }

        if ($("#formula-energy-running").val() == 'met') {
            running = Number($("[name='running']").val());
            run = runwalk.RunningWalking("running", running, weight);
        } else if ($("#formula-energy-running").val() == 'leger') {
            running = Number($("[name='run_velocity']").val());
            run = leger.RunningWalkingEnergyExpenditureLeger(weight, running);
        } else {
            running = Number($("[name='run_velocity']").val());
            run = runwalkenergy.RunningWalkingEnergyExpenditure("running", weight, running);
        }

      let ratio_kilometer = run.getCaloriesPrKilometer() / walk.getCaloriesPrKilometer();
      let ratio_minute = run.getCaloriesPrMinute() / walk.getCaloriesPrMinute();

        $("#walking-velocity").text(walking + ' km/t');
        $("#running-velocity").text(running + ' km/t');

        $("#calories_walking_kilometer").val(walk.getCaloriesPrKilometer().toFixed(0));
        $("#calories_walking_minute").val(walk.getCaloriesPrMinute().toFixed(0));
        $("#calories_running_minute").val(run.getCaloriesPrMinute().toFixed(0));
        $("#calories_running_kilometer").val(run.getCaloriesPrKilometer().toFixed(0));
        $("#ratio_kilometer").val(ratio_kilometer.toFixed(1));
        $("#ratio_minute").val(ratio_minute.toFixed(1));
    });

    $("#calculator_jump_cmj").submit(function(e) {
        console.log("CMJ test");
        e.preventDefault();

        let flight_time = Number($("[name='cmj_flight_time']").val());

        console.log('CMJ flight time ' + flight_time);

        let jump_height = 9.81 * Math.pow(flight_time, 2) / 8;

        jump_height = jump_height * 100;

        $("[name='cmj_jump_height']").val(jump_height.toFixed(2));
    });

    $("#calculator_dsi").submit(function(e) {
        console.log("DSI test");
        e.preventDefault();

        let peak_force_max = Number($("[name='dsi_peak_force_max_strength']").val());
        let peak_force_ballistic = Number($("[name='dsi_peak_force_max_ballistic']").val());

        let dsi = peak_force_ballistic / peak_force_max;

        $("[name='dsi']").val(dsi.toFixed(2));
    });

    $("#calculator_6sek_relative_ppo").submit(function(e) {
      console.log("6sek_relative_ppo");
      e.preventDefault();

      let ppo = Number($("[name='6sek_ppo']").val());
      let bw = Number($("[name='6sek_bw']").val());

      let relative_ppo = ppo / bw;

      $("[name='relative_ppo']").val(relative_ppo.toFixed(2));
    });

    $("#calculator_6sek_fi").submit(function(e) {
      console.log("6sek_fi");
      e.preventDefault();

      let best = Number($("[name='6sek_best']").val());
      let worst = Number($("[name='6sek_worst']").val());

      let fi = 100 * ((best - worst) / best);

      $("[name='fi']").val(fi.toFixed(2));
    });

    $("#calculator_galloway_magic_mile").submit(function(e) {
      console.log("Gallowway_magic_mile");
      e.preventDefault();

      let time_mm_minutes = Number($("[name='time_mm_minutes']").val());
      let time_mm_seconds = Number($("[name='time_mm_seconds']").val());

      let c = running.Running();
      let mm_velocity = c.getKilometersPrHour(1.609, time_mm_minutes, time_mm_seconds);

      console.log('mmtime' + mm_velocity);

      // 5k
      let time_5k_minutes = time_mm_minutes;
      let time_5k_seconds = time_mm_seconds + 33;
      if (time_5k_seconds > 59) {
        time_5k_seconds = time_5k_seconds - 60;
        time_5k_minutes = time_5k_minutes + 1;
      }

      let velocity_5k_tempo = c.getKilometersPrHour(1.609, time_5k_minutes, time_5k_seconds);

      let pace_5k_run = c.convertKmtToMinPerKm(velocity_5k_tempo);

      let velocity_10k_run = mm_velocity / 1.15;

      let pace_10k_run = c.convertKmtToMinPerKm(velocity_10k_run);

      let velocity_half_marathon_run = mm_velocity / 1.2;

      let pace_half_marathon_run = c.convertKmtToMinPerKm(velocity_half_marathon_run);

      let velocity_marathon_run = mm_velocity / 1.3;

      let pace_marathon_run = c.convertKmtToMinPerKm(velocity_marathon_run);

      let velocity_long_run = (mm_velocity / 1.55);

      let pace_long_run = c.convertKmtToMinPerKm(velocity_long_run);

      $("[name='pace_long_run']").val(pace_long_run);
      $("[name='pace_5k_run']").val(pace_5k_run);
      $("[name='pace_10k_run']").val(pace_10k_run);
      $("[name='pace_half_marathon_run']").val(pace_half_marathon_run);
      $("[name='pace_marathon_run']").val(pace_marathon_run);
    });

    $("#calculator_run_walk_time").submit(function(e) {
      console.log("run_walk_time");
      e.preventDefault();

      let time_running_minutes = Number($("[name='time_running_minutes']").val());
      let time_running_seconds = Number($("[name='time_running_seconds']").val());

      let time_walking_minutes = Number($("[name='time_walking_minutes']").val());
      let time_walking_seconds = Number($("[name='time_walking_seconds']").val());

      let pace_walking_minutes = Number($("[name='pace_walking_minutes']").val());
      let pace_running_minutes = Number($("[name='pace_running_minutes']").val());

      let pace_walking_seconds = Number($("[name='pace_walking_seconds']").val());
      let pace_running_seconds = Number($("[name='pace_running_seconds']").val());

      console.log('Pace walking' + pace_walking_minutes + ':' + pace_walking_seconds);
      console.log('Time' + time_walking_minutes + ':' + time_walking_seconds);
      console.log('Pace running' + pace_walking_minutes + ':' + pace_walking_seconds);

      // Calculate total running and walking distance

      let c = running.Running();

      let running_distance = c.convertMinPerKmToDistanceForDuration(pace_running_minutes, pace_running_seconds, time_running_minutes, time_running_seconds);
      let walking_distance = c.convertMinPerKmToDistanceForDuration(pace_walking_minutes, pace_walking_seconds, time_walking_minutes, time_walking_seconds);

      let total_distance = (running_distance + walking_distance) / 1000;
      let total_minutes = time_running_minutes + time_walking_minutes;
      let total_seconds = time_running_seconds + time_walking_seconds;
      if (total_seconds > 59) {
        total_seconds = total_seconds - 60;
        total_minutes = total_minutes + 1;
      }

      console.log('dist_running: ' + running_distance + 'dist_walking: ' + walking_distance + 'dist: ' + total_distance + ' - min: ' + total_minutes + ' - sec: ' + total_seconds);

      $("[name='velocity']").val(c.getKilometersPrHour(total_distance, total_minutes, total_seconds).toFixed(2));
      $("[name='pace']").val(c.getTimePrKilometer(total_distance, total_minutes, total_seconds));
    });

    $("#calculator_6sek_sdec").submit(function(e) {
      console.log("6sek_sdec");
      e.preventDefault();

      let type = $("[name='6sek_type']").val();

      let sek_1 = Number($("[name='6sek_1']").val());
      let sek_2 = Number($("[name='6sek_2']").val());
      let sek_3 = Number($("[name='6sek_3']").val());
      let sek_4 = Number($("[name='6sek_4']").val());
      let sek_5 = Number($("[name='6sek_5']").val());

      let best = Math.max(sek_1, sek_2, sek_3, sek_4, sek_5);
      let number_of_sprints = 5;

      let part = (sek_1 + sek_2 + sek_3 + sek_4 + sek_5) / (best * number_of_sprints);

      let sdec;

      if (type == 'running') {
        sdec = (part - 1) * 100;
      } else {
        sdec = (1 - part) * 100;
      }

      $("[name='6sek_sdec']").val(sdec.toFixed(2));
    });

    $("#calculator_jump_cmj_initial_velocity").submit(function(e) {
        console.log("CMJ test");
        e.preventDefault();

        let initial_velocity = Number($("[name='cmj_initial_velocity']").val());

        console.log('CMJ flight time ' + initial_velocity);

        let jump_height = Math.pow(initial_velocity, 2) / 9.81 / 2;

        jump_height = jump_height * 100;

        $("[name='cmj_jump_height_initial_velocity']").val(jump_height.toFixed(2));
    });

    // Calculate water intake
    $("#calculator_water_intake").submit(function(e) {
        console.log("Calculate Water Intake");
        e.preventDefault();

        let w = Number($("[name='weight']").val());
        let b = water.WaterIntake(w);

        $("[name='daily_water_intake_lower']").val(b.getDailyWaterIntake());
        $("[name='daily_water_intake_upper']").val(b.getDailyWaterIntake("upper"));
    });

    // Calculate BMI
    $("#calculator_ponderal_index").submit(function(e) {
        console.log("Calculate BMI");
        e.preventDefault();

        let h = Number($("[name='height']").val());
        let w = Number($("[name='weight']").val());

        let b = ponderalindex.PonderalIndex(h, w);

        $("[name='PMI']").val(b.getPonderalIndex().toFixed(1));
    });

    // Calculate Body Water
    $("#calculator_bodywater").submit(function(e) {
        console.log("Calculate Body Water");
        e.preventDefault();

      let a = Number($("#age").val());
      let h = Number($("#height").val());
      let w = Number($("#weight").val());
      let g = $("[name='sex']:checked").val();

      let f = tbw.BodyWater(h, w, a, g);

        $("#tbw").val(f.getTotalBodyWater().toFixed(2));
        $("#tbw_pct").val(f.getPercent().toFixed(2));
    });

    $("#calculator_energifordeling").submit(function(e) {
      console.log("Calculate energifordeling");
      e.preventDefault();

      let kcal = Number($("[name='kcal']").val());
      let weight = Number($("[name='weight']").val());
      let protein_g = Number($("[name='protein_g']").val());
      let cho_g = Number($("[name='cho_g']").val());

      let protein_daily_g = protein_g * weight;
      let protein_daily_kcal = 4 * protein_daily_g;
      let protein_daily_kj = protein_daily_kcal * 4.186;
      let protein_daily_e = protein_daily_kcal / kcal * 100;
      let cho_daily_g = cho_g * weight;
      let cho_daily_kcal = 4 * cho_daily_g;
      let cho_daily_kj = cho_daily_kcal * 4.186;
      let cho_daily_e = cho_daily_kcal / kcal * 100;
      let fat_daily_kcal = kcal - cho_daily_kcal - protein_daily_kcal;
      let fat_daily_kj = fat_daily_kcal * 4.186;
      let fat_daily_g = fat_daily_kcal / 9;
      let fat_daily_e = fat_daily_kcal / kcal * 100;

      $("#protein_daily_g").text(protein_daily_g.toFixed(0));
      $("#protein_daily_kcal").text(protein_daily_kcal.toFixed(0));
      $("#protein_daily_kj").text(protein_daily_kj.toFixed(0));
      $("#protein_daily_e").text(protein_daily_e.toFixed(0));
      $("#cho_daily_g").text(cho_daily_g.toFixed(0));
      $("#cho_daily_kcal").text(cho_daily_kcal.toFixed(0));
      $("#cho_daily_kj").text(cho_daily_kj.toFixed(0));
      $("#cho_daily_e").text(cho_daily_e.toFixed(0));
      $("#fat_daily_g").text(fat_daily_g.toFixed(0));
      $("#fat_daily_kcal").text(fat_daily_kcal.toFixed(0));
      $("#fat_daily_kj").text(fat_daily_kj.toFixed(0));
      $("#fat_daily_e").text(fat_daily_e.toFixed(0));
    });

    $("#calculator_inol_reverse").submit(function(e) {
      console.log("Calculate INOL");
      e.preventDefault();
      let inol_value = Number($("[name='inol_reverse_inol']").val());
      let intensity = Number($("[name='inol_reverse_intensity']").val());

      let watt = inol.INOL(intensity);

      $("[name='inol_reverse_reps']").val(watt.getReps(inol_value));
    });

    $("#calculator_ffmi").submit(function(e) {
      console.log("Calculate FFMI");
      e.preventDefault();
      let weight = Number($("[name='ffmi_weight']").val());
      let height = Number($("[name='ffmi_height']").val());
      let fp = Number($("[name='ffmi_fat_percent']").val());

      let body_fat = weight * (fp / 100);

      let fat_free_mass = weight * (1 - (body_fat / 100));

      let ffmi = fat_free_mass / Math.Pow(height, 2);
      let ffmi_normalized = ffmi + 6.1 * (1.8 - height);

      $("[name='ffmi']").val(ffmi);
      $("[name='ffmi_normalized']").val(ffmi_normalized);
    });

    // Calculate Index 23
    $("#calculator_index23").submit(function(e) {
        console.log("Calculate Index23");
        e.preventDefault();

      let height = Number($("#height").val());
      let weight = Number($("#weight").val());
      let kondital = Number($("#kondital").val());

      let i = index23.FitnessIndex23(height, weight);

        $("#index23").val(i.getIndex23BasedOnFitnessLevel(kondital));
    });

    $("#calculator_necessary_energy_deficit").submit(function(e) {
        console.log("Calculate calculator_necessary_energy_deficit");
        e.preventDefault();

      let lost = Number($("[name='lost']").val());
      let days = Number($("[name='days']").val());
      let lost_day = lost / days * 1000;
      let fat = 9; //kcal
      let diff = lost_day * fat;
      let weight_loss = lost_day;

        $("[name='daily_diff']").val(diff.toFixed(0) + ' kcal');
        $("[name='daily_weight_loss']").val(weight_loss.toFixed(0) + ' g');
    });

    // Calculate BMR - Benedict Harris
    $("#calculator_change").submit(function(e) {
        console.log("Calculate Equilibrium");
        e.preventDefault();

      let tee = Number($("#calculator_change [name='tee']").val());
      let intake = Number($("[name='intake']").val());

      let b = bmr_equilibrium.BMREquilibrium();

      let balance = b.getBalance(tee, intake);

        $("[name='balance']").val(balance + ' kJ');
        $("[name='weekly_weightchange']").val((b.getMaximalWeightChange(balance, 7) * 1000).toFixed(0) + ' g');
        $("[name='monthly_weightchange']").val(b.getMaximalWeightChange(balance, 30).toFixed(2) + ' kg');
    });

    $("#calculator_critical_power_time").submit(function(e) {
        console.log("Calculate CP Time");
        e.preventDefault();

        let cp = Number($("[name='time_cp']").val());
        let w = Number($("[name='time_w']").val());
        let p = Number($("[name='time_p']").val());

        let time = ((1000 * w) / (p - cp));

        $("[name='time']").val(time.toFixed(0));
    });

    $("#calculator_critical_power_power_for_time").submit(function(e) {
        console.log("Calculate CP Power for time");
        e.preventDefault();

        let cp = Number($("[name='power_time_cp']").val());
        let w = Number($("[name='power_time_w']").val());
        let t = Number($("[name='power_time_time']").val());

        let p = ((1000 * w) / t) + cp;

        $("[name='power_for_time']").val(p.toFixed(0));
    });

    $("#calculator_bruce").submit(function(e) {
        console.log("Calculate Bruce");
        e.preventDefault();

        let T = Number($("[name='bruce_time']").val());

        let kondital = 14.8 - (1.379 * T) + (0.451 * Math.pow(T, 2)) - (0.012 * Math.pow(T, 3));

        $("[name='bruce_kondital']").val(kondital.toFixed(0));
    });

    $("#calculator_critical_power").submit(function(e) {
        console.log("Calculate CP");
        e.preventDefault();

        let p3 = Number($("[name='p3']").val());
        let p12 = Number($("[name='p12']").val());

        let cp = ((12 * p12) - (3 * p3)) / 9;
        let w = 0.24 * (p3 - p12);

        $("[name='cp']").val(cp.toFixed(0));
        $("[name='w']").val(w.toFixed(0));
    });

    $("#calculator_blood").submit(function(e) {
        console.log("Calculate Blood");
        e.preventDefault();

        let formula = $("[name='bloodvolume-formula']").val();
        let gender = $("[name='gender']").val();
        let age = Number($("[name='age']").val());
        let weight = Number($("[name='weight']").val());
        let height = Number($("[name='height']").val());

        let b = blood.Blood(gender, age, weight, height);

        $("[name='bloodvolume']").val(b.getVolume().toFixed(0));
    });

  $("#calculator_cho_usage_biking").submit(function(e) {
    console.log("Calculate CHO usage biking");
    e.preventDefault();

    // let formula = $("[name='ee-formula']").val();

    let efficiency = Number($("[name='efficiency']").val()) / 100;
    let fat_energy = 9.4;
    let cho_energy = 4.1;

    // Zone 1
    let z1_min = Number($("[name='cho_zone1_time']").val());
    let z1_int_a = Number($("[name='cho_zone1_a']").val());
    let z1_r = Number($("[name='cho_zone1_r']").val());

    let z1_kcal = ((z1_min * 60) * z1_int_a) / efficiency / 4186;

    let z1 = vo2kcal.VO2Kcal(z1_r);

    let z1_fat_g = z1.getPercentFatUtilized() / 100 * z1_kcal / fat_energy;
    let z1_cho_g = z1.getPercentCHOUtilized() / 100 * z1_kcal / cho_energy;

    $("#cho_zone1_output_time").text(z1_min.toFixed(0));
    $("#cho_zone1_output_int").text(z1_int_a.toFixed(0));
    $("#cho_zone1_output_r").text(z1_r.toFixed(2));
    $("#cho_zone1_output_kcal").text(z1_kcal.toFixed(0));
    $("#cho_zone1_output_fat").text(z1_fat_g.toFixed(0));
    $("#cho_zone1_output_cho").text(z1_cho_g.toFixed(0));

    // Zone 2
    let z2_min = Number($("[name='cho_zone2_time']").val());
    let z2_int_a = Number($("[name='cho_zone2_a']").val());
    let z2_r = Number($("[name='cho_zone2_r']").val());

    let z2_kcal = ((z2_min * 60) * z2_int_a) / efficiency / 4186;

    let z2 = vo2kcal.VO2Kcal(z2_r);

    let z2_fat_g = z2.getPercentFatUtilized() / 100 * z2_kcal / fat_energy;
    let z2_cho_g = z2.getPercentCHOUtilized() / 100 * z2_kcal / cho_energy;

    $("#cho_zone2_output_time").text(z2_min.toFixed(0));
    $("#cho_zone2_output_int").text(z2_int_a.toFixed(0));
    $("#cho_zone2_output_r").text(z2_r.toFixed(2));
    $("#cho_zone2_output_kcal").text(z2_kcal.toFixed(0));
    $("#cho_zone2_output_fat").text(z2_fat_g.toFixed(0));
    $("#cho_zone2_output_cho").text(z2_cho_g.toFixed(0));

    // Zone 3
    let z3_min = Number($("[name='cho_zone3_time']").val());
    let z3_int_a = Number($("[name='cho_zone3_a']").val());
    let z3_r = Number($("[name='cho_zone3_r']").val());

    let z3_kcal = ((z3_min * 60) * z3_int_a) / efficiency / 4186;

    let z3 = vo2kcal.VO2Kcal(z3_r);

    let z3_fat_g = z3.getPercentFatUtilized() / 100 * z3_kcal / fat_energy;
    let z3_cho_g = z3.getPercentCHOUtilized() / 100 * z3_kcal / cho_energy;

    $("#cho_zone3_output_time").text(z3_min.toFixed(0));
    $("#cho_zone3_output_int").text(z3_int_a.toFixed(0));
    $("#cho_zone3_output_r").text(z3_r.toFixed(2));
    $("#cho_zone3_output_kcal").text(z3_kcal.toFixed(0));
    $("#cho_zone3_output_fat").text(z3_fat_g.toFixed(0));
    $("#cho_zone3_output_cho").text(z3_cho_g.toFixed(0));

    // Zone 4
    let z4_min = Number($("[name='cho_zone4_time']").val());
    let z4_int_a = Number($("[name='cho_zone4_a']").val());
    let z4_r = Number($("[name='cho_zone4_r']").val());

    let z4_kcal = ((z4_min * 60) * z4_int_a) / efficiency / 4186;

    let z4 = vo2kcal.VO2Kcal(z4_r);

    let z4_fat_g = z4.getPercentFatUtilized() / 100 * z4_kcal / fat_energy;
    let z4_cho_g = z4.getPercentCHOUtilized() / 100 * z4_kcal / cho_energy;

    $("#cho_zone4_output_time").text(z4_min.toFixed(0));
    $("#cho_zone4_output_int").text(z4_int_a.toFixed(0));
    $("#cho_zone4_output_r").text(z4_r.toFixed(2));
    $("#cho_zone4_output_kcal").text(z4_kcal.toFixed(0));
    $("#cho_zone4_output_fat").text(z4_fat_g.toFixed(0));
    $("#cho_zone4_output_cho").text(z4_cho_g.toFixed(0));

    // Zone 5
    let z5_min = Number($("[name='cho_zone5_time']").val());
    let z5_int_a = Number($("[name='cho_zone5_a']").val());
    let z5_r = Number($("[name='cho_zone5_r']").val());

    let z5_kcal = ((z5_min * 60) * z5_int_a) / efficiency / 4186;

    let z5 = vo2kcal.VO2Kcal(z5_r);

    console.log(z5.getPercentCHOUtilized());
    let z5_fat_g = z5.getPercentFatUtilized() / 100 * z5_kcal / fat_energy;
    let z5_cho_g = z5.getPercentCHOUtilized() / 100 * z5_kcal / cho_energy;

    $("#cho_zone5_output_time").text(z5_min.toFixed(0));
    $("#cho_zone5_output_int").text(z5_int_a.toFixed(0));
    $("#cho_zone5_output_r").text(z5_r.toFixed(2));
    $("#cho_zone5_output_kcal").text(z5_kcal.toFixed(0));
    $("#cho_zone5_output_fat").text(z5_fat_g.toFixed(0));
    $("#cho_zone5_output_cho").text(z5_cho_g.toFixed(0));

    let total_fat_g = z1_fat_g + z2_fat_g + z3_fat_g + z4_fat_g + z5_fat_g;
    let total_cho_g = z1_cho_g + z2_cho_g + z3_cho_g + z4_cho_g + z5_cho_g;
    let total_time = z1_min + z2_min + z3_min + z4_min + z5_min;
    let total_kcal = z1_kcal + z2_kcal + z3_kcal + z4_kcal + z5_kcal;

    $("#cho_total_time").text(total_time.toFixed(0));
    $("#cho_total_fat").text(total_fat_g.toFixed(0));
    $("#cho_total_cho").text(total_cho_g.toFixed(0));
    $("#cho_total_kcal").text(total_kcal.toFixed(0));

    let weight = Number($("[name='weight']").val());
    let cho_capacity_bw = Number($("[name='glycogen_capacity_per_kg_bw']").val());
    let glycogen_threshold_percentage = Number($("[name='glycogen_threshold_percentage']").val());

    let glycogen_capacity = cho_capacity_bw * weight;
    let accepted_threshold = glycogen_threshold_percentage / 100 * glycogen_capacity;
    let accepted_depletion = glycogen_capacity - accepted_threshold;
    let needed_refueling = total_cho_g - accepted_depletion;
    let message = '';
    if (needed_refueling < 0) {
      needed_refueling = 0;
      message = "Du kan formentlig klare denne tur uden at skulle genopfylde kulhydrat undervejs, men du vil formentlig stadig have god effekt af at indtage noget. Hvis du vil have fuld genopfyldning, så tjek tabellen nedenunder.";
    } else {
      message = "Hvis du vil have fuld genopfyldning undervejs, så kan du tjekke tabellen herunder."
    }

    $("#glycogen_capacity").text(glycogen_capacity.toFixed(0) + " g");
    $("#glycogen_accepted_threshold").text(accepted_threshold.toFixed(0) + " g");
    $("#glycogen_accepted_depletion").text(accepted_depletion.toFixed(0) + " g");
    $("#glycogen_accepted_depletion_1").text(accepted_depletion.toFixed(0) + " g");
    $("#cho_total_cho_1").text(total_cho_g.toFixed(0) + " g");
    $("#glycogen_refueling_needed").text(needed_refueling.toFixed(0) + " g");
    $("#message").text(message);

    ///
    let cho_usage_per_hour = total_cho_g / total_time * 60;
    let cho_intake_per_hour = cho_usage_per_hour;
    let glucose = 0;
    let fructose = 0;

    if (cho_usage_per_hour <= 60) {
      glucose = cho_usage_per_hour;
      fructose = 0;
    } else if (cho_usage_per_hour <= 90) {
      glucose = 60;
      fructose = cho_usage_per_hour - 60;
    } else if (cho_usage_per_hour <= 130) {
      glucose = 60;
      fructose = cho_usage_per_hour - 60;
    } else {
      cho_intake_per_hour = 130
      glucose = 60;
      fructose = 70;
    }

    let ratio;
    if (fructose > 0) {
      const g = (glucose / fructose).toFixed(1);
      ratio = `1:${(1 / g).toFixed(1)}`;  // Normalize to 1:X
    } else {
      ratio = "Only glucose";
    }

    $("#cho_usage_per_hour").text(cho_usage_per_hour.toFixed(0));
    $("#cho_intake_per_hour").text(cho_intake_per_hour.toFixed(0));
    $("#cho_intake_glucose_per_hour").text(glucose.toFixed(0));
    $("#cho_intake_fructose_per_hour").text(fructose.toFixed(0));
    $("#cho_intake_ratio_per_hour").text(ratio);
});

    $("#calculator_lung").submit(function(e) {
        console.log("Calculate Lungs");
        e.preventDefault();
      let gender = $("[name='gender']").val();
      let age = Number($("[name='age']").val());
      let height = Number($("[name='height']").val());

      let b = lung.Lung(gender, height, age);

        $("[name='vital_capacity']").val(b.getVitalCapacity().toFixed(0));
    });

    $("#calculator_riegels").submit(function(e) {
        console.log("Riegels formular");
        e.preventDefault();

      let dist = Number($("[name='dist']").val());
      let hours = Number($("[name='hours']").val());
      let minutes = Number($("[name='minutes']").val());
      let seconds = Number($("[name='seconds']").val());

      let b = riegel.Riegel(dist, hours, minutes, seconds);

        $("#results").html(b.getTableWithEndTimes());
    });

    $("#calculator_weightloss_running_time").submit(function(e) {
        console.log("Running time weight loss");
        e.preventDefault();

      let weight = Number($("[name='weight']").val());
      let weight_change = Number($("[name='change']").val());
      let hours = Number($("[name='hours']").val());
      let minutes = Number($("[name='minutes']").val());
      let seconds = Number($("[name='seconds']").val());
      let change_effect = Number($("[name='change_effect']").val());

      let b = running_weightchange.RunningWeightLoss(weight, weight_change, change_effect / 100);

        $("#result").val(b.getEstimatedFinishTime(hours, minutes, seconds));
    });

    // Calculate VMax
    $("#calculator_vmax_bike_vmax").submit(function(e) {
        console.log("Calculate Vmax from VO2");
        e.preventDefault();
      let vo2max = Number($("[name='vo2max']").val());

      let b = vmax_bike.Vmax(vo2max);

        $("[name='vmax']").val(b.getVmax());
    });

    // Calculate VMax intervals biking
    $("#calculator_vmax_biking_intervals").submit(function(e) {
        console.log("Calculate Vmax for Biking");
        e.preventDefault();

      let vmax = Number($("[name='biking_vmax_program']").val());
      let tmax_min = Number($("[name='biking_tmax_min']").val());
      let tmax_sec = Number($("[name='biking_tmax_sec']").val());
      let warmup_percentage = Number($("[name='biking_warmup_percentage']").val());
      let tmax_percentage = Number($("[name='biking_tmax_percentage']").val());
      let vmax_pause_percentage = Number($("[name='biking_vmax_pause_percentage']").val());
      let tmax_pause_percentage = Number($("[name='biking_tmax_pause_percentage']").val());

      let b = vmax_intervals.VmaxIntervals(vmax, tmax_min, tmax_sec);

        $("[name='biking_warmup_velocity']").val(b.getVelocity(warmup_percentage));
        $("[name='biking_vmax_program_value']").val(vmax);
        $("[name='biking_time_program_time']").val(b.getTime(tmax_percentage));
        $("[name='biking_pause_velocity']").val(b.getVelocity(vmax_pause_percentage));
        $("[name='biking_time_pause']").val(b.getTime(tmax_pause_percentage));
    });

    // Calculate VMax intervals biking
    $("#calculator_vmax_running_intervals").submit(function(e) {
        console.log("Calculate Vmax for Running");
        e.preventDefault();

      let vmax = Number($("[name='running_vmax_program']").val());
      let tmax_min = Number($("[name='running_tmax_min']").val());
      let tmax_sec = Number($("[name='running_tmax_sec']").val());
      let warmup_percentage = Number($("[name='running_warmup_percentage']").val());
      let tmax_percentage = Number($("[name='running_tmax_percentage']").val());
      let vmax_pause_percentage = Number($("[name='running_vmax_pause_percentage']").val());
      let tmax_pause_percentage = Number($("[name='running_tmax_pause_percentage']").val());

      let b = vmax_intervals.VmaxIntervals(vmax, tmax_min, tmax_sec);

        $("[name='running_warmup_velocity']").val(b.getVelocity(warmup_percentage));
        $("[name='running_vmax_program_value']").val(vmax);
        $("[name='running_time_program_time']").val(b.getTime(tmax_percentage));
        $("[name='running_pause_velocity']").val(b.getVelocity(vmax_pause_percentage));
        $("[name='running_time_pause']").val(b.getTime(tmax_pause_percentage));
        return false;
    });

    // Calculate Intensity
    $("#calculator_hr_intensity_hrr").submit(function(e) {
        console.log("Calculate HR intensity HRR");
        e.preventDefault();

      let hr_rest = Number($("[name='hr_rest']").val());
      let max_hr = Number($("[name='hr_max']").val());
      let hr_work = Number($("[name='hr_work']").val());

      let hr = hr_intensity.HRIntensity(max_hr);
      let result = hr.getHRIntensityFromHeartRateReserve(hr_rest, hr_work);

        $("[name='hrr_intensity']").val(result.toFixed(0));
    });

     // Calculate Intensity
    $("#calculator_hr_intensity_work").submit(function(e) {
        console.log("Calculate HR work intensity HRR");
        e.preventDefault();

      let hr_rest = Number($("[name='hr_rest_form2']").val());
      let hr_max = Number($("[name='hr_max_form2']").val());
      let hr_intensity = Number($("[name='intensity']").val());

      let hr = hr_intensity.HRIntensity(hr_max);
      let result = hr.getHRBasedOnIntensityFromHeartRateReserve(hr_rest, hr_intensity);

        $("[name='hrr_heartrate']").val(result.toFixed(0));
    });

     // Pushups
    $("#calculator_pushups").submit(function(e) {
        console.log("Calculate Pushups");
        e.preventDefault();

      let gender = $("[name='gender']:checked").val();
      let age = Number($("[name='age']").val());
      let repetitions = Number($("[name='repetitions']").val());

      let p = pushup.Pushup(gender, age, repetitions);

        $("[name='population_average']").val(p.getPopulationAverage());
        $("[name='score']").val(p.getScore());
        $("[name='rating']").val(p.getRating());
    });

    $("#calculator_kipchoge_challenge").submit(function(e) {
      console.log("Calculate time");
      e.preventDefault();

      let velocity = Number($("[name='velocity']").val());

      let run = running.Running();

      let time, min, sec;

      time = run.getTimeFromDistanceAndVelocity(0.1, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t100']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(0.2, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t200']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(0.4, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t400']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(0.6, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t600']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(0.8, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t800']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(1, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t1000']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(1.2, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t1200']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(1.4, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t1400']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(1.6, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t1600']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(1.8, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t1800']").val(min + ':' + sec);

      time = run.getTimeFromDistanceAndVelocity(2, velocity);
      min = Math.floor(time);
      sec = (time - min) * 60;
      sec = sec.toFixed(0);
      if (sec < 10) {
        sec = '0' + sec;
      }

      $("[name='t2000']").val(min + ':' + sec);
    });

    $("#calculator_running_economy").submit(function(e) {
        console.log("Calculate running economy");
        e.preventDefault();

        let weight = Number($("[name='weight']").val());
        let velocity = Number($("[name='velocity']").val());
        let vo2 = Number($("[name='vo2']").val());

        let c = running_economy.RunningEconomy(vo2, velocity);

        $("#running_economy").val(c.getRunningEconomyInMlPrKgPrKm(weight).toFixed(0));
        $("#running_economy_min").val(c.getMlOxygenPrKgPrMin(weight).toFixed(0));

    });

    $("#calculator_oxygen_uptake").submit(function(e) {
        console.log("Calculate oxygen uptake");
        e.preventDefault();

        let weight = Number($("[name='fitness_weight']").val());
        let oxygenuptake = Number($("[name='fitness_oxygenuptake']").val());

        let c = running_economy.RunningEconomy(weight, oxygenuptake);

        $("#fitness_level").val(c.getFitnessLevel().toFixed(2));
    });

    // Calculate Cooper 12 min
    $("#calculator_cooper_reverse_test").submit(function(e) {
      console.log("Calculate CooperTest");
      e.preventDefault();

      let kondital = Number($("#reverse-kondital").val());

      let c = cooper_12min.Cooper12Min();

      $("#reverse-distance").val(c.getDistanceFromVO2Max(kondital).toFixed(0));
    });

    $("#calculator_fat_percent_food").submit(function(e) {
        console.log("Calculate Fat Energy Pct");
        e.preventDefault();

      let kj = Number($("#kj").val());
      let fat = Number($("#fat").val());

      let c = fatenergypct.FatEnergyPct(kj, fat);

        $("#fat_energy_pct").val(c.getFatEnergyPct());
    });
});
