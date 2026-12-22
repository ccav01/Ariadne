/**
 * Ariadne HA Package
 * Home Assistant configuration: sensors, input_booleans, input_numbers, automations.
 */

export const HA_PACKAGE = {
  input_boolean: {
    a1_mini_plate_clear: {
      name: 'A1 Mini Plate Clear',
      icon: 'mdi:printer-check',
      initial: false
    }
  },
  input_number: {
    a1_mini_plate_cycler_plates_remaining: {
      name: 'PlateCycler Plates Remaining',
      min: 0,
      max: 10,
      step: 1,
      initial: 4,
      unit_of_measurement: 'plates',
      icon: 'mdi:layers-outline'
    }
  },
  sensor: {
    a1_mini_ams_slot_1: {
      name: 'AMS Slot 1',
      state: 'PLA',
      attributes: {
        filament_type: 'PLA',
        color: 'FFFFFF',
        loaded_date: null,
        remaining: 100
      }
    },
    a1_mini_ams_slot_2: {
      name: 'AMS Slot 2',
      state: 'PETG',
      attributes: {
        filament_type: 'PETG',
        color: 'FF0000',
        loaded_date: null,
        remaining: 100
      }
    },
    a1_mini_plate_cycler_status: {
      name: 'PlateCycler Status',
      state: 'idle',
      attributes: {
        enabled: false,
        plates_remaining: 4,
        current_plate: null
      }
    }
  },
  automation: {
    a1_mini_print_start: {
      alias: 'A1 Mini Print Start',
      trigger: [],
      condition: [],
      action: []
    },
    a1_mini_print_complete: {
      alias: 'A1 Mini Print Complete',
      trigger: [],
      condition: [],
      action: []
    },
    a1_mini_quiet_hours: {
      alias: 'A1 Mini Quiet Hours',
      trigger: [],
      condition: [],
      action: []
    }
  }
};

export default HA_PACKAGE;
